package scheduler

import (
	"sort"
	"sync"
	"time"

	"github.com/Ember1012/API-RateRoute/internal/pricing"
	"github.com/shopspring/decimal"
)

type ProviderState struct {
	ID                   int
	Enabled              bool
	Status               string
	BaseURL              string
	CredentialsAvailable bool
	CreditUSDPerCNY      decimal.Decimal
}

type GroupState struct {
	ID                   int
	ProviderID           int
	Enabled              bool
	Status               string
	BaseURLOverride      string
	CredentialsAvailable bool
	Multiplier           decimal.Decimal
	Priority             int
	MaxConcurrency       int
	CurrentConcurrency   int
	ConsecutiveFailures  int
	CooldownUntil        time.Time
	LastSuccessAt        time.Time
}

type GroupModelState struct {
	GroupID         int
	RequestModel    string
	UpstreamModel   string
	Enabled         bool
	ModelMultiplier decimal.Decimal
}

type RouteCandidate struct {
	RequestModel        string
	UpstreamModel       string
	ProviderID          int
	Factor              decimal.Decimal
	Priority            int
	CurrentConcurrency  int
	ConsecutiveFailures int
	LastSuccessAt       time.Time
	GroupID             int
}

type GroupLimiter struct {
	mu       sync.Mutex
	max      map[int]int
	current  map[int]int
	cooldown map[int]time.Time
}

func NewGroupLimiter() *GroupLimiter {
	return &GroupLimiter{
		max:      make(map[int]int),
		current:  make(map[int]int),
		cooldown: make(map[int]time.Time),
	}
}

func (l *GroupLimiter) Acquire(groupID, max int) bool {
	l.mu.Lock()
	defer l.mu.Unlock()
	if l.cooldown[groupID].After(time.Now()) {
		return false
	}
	if max <= 0 {
		l.current[groupID]++
		return true
	}
	if l.current[groupID] >= max {
		return false
	}
	l.current[groupID]++
	return true
}

func (l *GroupLimiter) Release(groupID int) {
	l.mu.Lock()
	defer l.mu.Unlock()
	if l.current[groupID] > 0 {
		l.current[groupID]--
	}
}

func (l *GroupLimiter) SetCooldown(groupID int, until time.Time) {
	l.mu.Lock()
	defer l.mu.Unlock()
	l.cooldown[groupID] = until
}

func (l *GroupLimiter) IsCoolingDown(groupID int) bool {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.cooldown[groupID].After(time.Now())
}

type Scheduler struct {
	limiter *GroupLimiter
}

func NewScheduler() *Scheduler {
	return &Scheduler{
		limiter: NewGroupLimiter(),
	}
}

func (s *Scheduler) BuildCandidates(requestModel string, providers []ProviderState, groups []GroupState, models []GroupModelState, now time.Time) []RouteCandidate {
	var candidates []RouteCandidate
	for _, gm := range models {
		if !gm.Enabled || gm.RequestModel != requestModel {
			continue
		}
		for _, g := range groups {
			if g.ID != gm.GroupID {
				continue
			}
			if !g.Enabled || g.Status != "available" {
				continue
			}
			// check provider
			var provider ProviderState
			var found bool
			for _, p := range providers {
				if p.ID == g.ProviderID {
					provider = p
					found = true
					break
				}
			}
			if !found || !provider.Enabled || provider.Status != "available" {
				continue
			}
			gURL := g.BaseURLOverride
			if gURL == "" {
				gURL = provider.BaseURL
			}
			if gURL == "" {
				continue
			}
			if !g.CredentialsAvailable && !provider.CredentialsAvailable {
				continue
			}
			if g.CooldownUntil.After(now) {
				continue
			}
			if g.MaxConcurrency > 0 && g.CurrentConcurrency >= g.MaxConcurrency {
				continue
			}
			// lookup multipliers and credit
			var credit decimal.Decimal
			var gMult decimal.Decimal
			var mMult decimal.Decimal
			for _, p := range providers {
				if p.ID == g.ProviderID {
					credit = p.CreditUSDPerCNY
					break
				}
			}
			gMult = g.Multiplier
			mMult = gm.ModelMultiplier
			if gMult.IsZero() || mMult.IsZero() {
				continue
			}
			factor, err := pricing.EffectiveCostFactor(gMult, mMult, credit)
			if err != nil {
				continue
			}
			cand := RouteCandidate{
				RequestModel:        requestModel,
				UpstreamModel:       gm.UpstreamModel,
				ProviderID:          g.ProviderID,
				Factor:              factor,
				Priority:            g.Priority,
				CurrentConcurrency:  g.CurrentConcurrency,
				ConsecutiveFailures: g.ConsecutiveFailures,
				LastSuccessAt:       g.LastSuccessAt,
				GroupID:             g.ID,
			}
			candidates = append(candidates, cand)
		}
	}
	sort.Slice(candidates, func(i, j int) bool {
		if candidates[i].Factor.Cmp(candidates[j].Factor) != 0 {
			return candidates[i].Factor.LessThan(candidates[j].Factor)
		}
		if candidates[i].Priority != candidates[j].Priority {
			return candidates[i].Priority > candidates[j].Priority
		}
		if candidates[i].CurrentConcurrency != candidates[j].CurrentConcurrency {
			return candidates[i].CurrentConcurrency < candidates[j].CurrentConcurrency
		}
		if candidates[i].ConsecutiveFailures != candidates[j].ConsecutiveFailures {
			return candidates[i].ConsecutiveFailures < candidates[j].ConsecutiveFailures
		}
		if candidates[i].LastSuccessAt != candidates[j].LastSuccessAt {
			return candidates[i].LastSuccessAt.After(candidates[j].LastSuccessAt)
		}
		return candidates[i].GroupID < candidates[j].GroupID
	})
	return candidates
}
