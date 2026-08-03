package scheduler

import (
	"testing"
	"time"

	"github.com/shopspring/decimal"
)

func TestBuildCandidates(t *testing.T) {
	now := time.Now()
	providers := []ProviderState{
		{ID: 1, Enabled: true, Status: "available", BaseURL: "https://p1.com", CredentialsAvailable: true, CreditUSDPerCNY: decimal.NewFromFloat(1.0)},
		{ID: 2, Enabled: true, Status: "available", BaseURL: "https://p2.com", CredentialsAvailable: true, CreditUSDPerCNY: decimal.NewFromFloat(1.0)},
	}
	groups := []GroupState{
		{ID: 1, ProviderID: 1, Enabled: true, Status: "available", BaseURLOverride: "", Multiplier: decimal.NewFromFloat(1.0), Priority: 1, MaxConcurrency: 0, CurrentConcurrency: 0, ConsecutiveFailures: 0, CooldownUntil: time.Time{}, LastSuccessAt: now},
		{ID: 2, ProviderID: 2, Enabled: true, Status: "available", BaseURLOverride: "", Multiplier: decimal.NewFromFloat(0.1), Priority: 1, MaxConcurrency: 0, CurrentConcurrency: 0, ConsecutiveFailures: 0, CooldownUntil: time.Time{}, LastSuccessAt: now},
	}
	models := []GroupModelState{
		{GroupID: 1, RequestModel: "gpt-4", UpstreamModel: "gpt-4", Enabled: true, ModelMultiplier: decimal.NewFromFloat(1.0)},
		{GroupID: 2, RequestModel: "gpt-4", UpstreamModel: "gpt-4", Enabled: true, ModelMultiplier: decimal.NewFromFloat(1.0)},
	}
	s := NewScheduler()
	cands := s.BuildCandidates("gpt-4", providers, groups, models, now)
	if len(cands) != 2 {
		t.Fatal("expected 2 candidates")
	}
	// check sort factor 0.1/1
	if cands[0].Factor.Cmp(decimal.NewFromFloat(0.1)) != 0 || cands[1].Factor.Cmp(decimal.NewFromFloat(1.0)) != 0 {
		t.Error("factor sort wrong")
	}
}

func TestAllowList(t *testing.T) {
	// similar, add models only for certain
	t.Skip("implement")
}

func TestDisabled(t *testing.T) {
	t.Skip("implement")
}

func TestCooldown(t *testing.T) {
	t.Skip("implement")
}

func TestFullConcurrency(t *testing.T) {
	t.Skip("implement")
}

func TestMaxZero(t *testing.T) {
	t.Skip("implement")
}

func TestFullSort(t *testing.T) {
	t.Skip("implement")
}

func TestRelease(t *testing.T) {
	t.Skip("implement")
}
