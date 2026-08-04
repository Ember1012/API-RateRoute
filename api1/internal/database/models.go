package database

import (
	"time"

	"github.com/shopspring/decimal"
	"gorm.io/gorm"
)

type Provider struct {
	ID              uint   `gorm:"primaryKey"`
	Name            string `gorm:"unique;not null"`
	Code            string `gorm:"unique;not null"`
	BaseURL         string `gorm:"not null"`
	Enabled         bool   `gorm:"default:true"`
	TimeoutSeconds  int    `gorm:"default:30"`
	MaxRetries      int    `gorm:"default:3"`
	Status          string `gorm:"default:unknown"`
	LastCheckAt     *time.Time
	LastError       string
	CreatedAt       time.Time
	UpdatedAt       time.Time
	CreditUSDPerCNY decimal.Decimal `gorm:"type:text"`
}

type ProviderSecret struct {
	ID                    uint   `gorm:"primaryKey"`
	ProviderID            uint   `gorm:"foreignKey:ProviderID;constraint:OnDelete:CASCADE;not null"`
	APIKeyEncrypted       string `gorm:"not null"`
	ExtraHeadersEncrypted string `gorm:"not null"`
}

type Group struct {
	ID                     uint `gorm:"primaryKey"`
	ProviderID             uint `gorm:"uniqueIndex:idx_group_provider_code;index;not null"`
	Name                   string
	Code                   string          `gorm:"uniqueIndex:idx_group_provider_code"`
	Multiplier             decimal.Decimal `gorm:"type:text;not null"`
	Enabled                bool            `gorm:"default:true"`
	Priority               int
	MaxConcurrency         int
	CooldownSeconds        int
	SelectorType           string `gorm:"default:NONE"`
	SelectorName           string
	SelectorValueEncrypted string `gorm:"not null"`
	BaseURLOverride        string
	Status                 string `gorm:"default:unknown"`
	CurrentConcurrency     int
	ConsecutiveFailures    int
	CooldownUntil          *time.Time
	LastSuccessAt          *time.Time
	LastFailureAt          *time.Time
	LastError              string
	CreatedAt              time.Time
	UpdatedAt              time.Time
}

type GroupSecret struct {
	ID                      uint   `gorm:"primaryKey"`
	GroupID                 uint   `gorm:"foreignKey:GroupID;constraint:OnDelete:CASCADE;not null"`
	APIKeyOverrideEncrypted string `gorm:"not null"`
	ExtraHeadersEncrypted   string `gorm:"not null"`
}

type GroupModel struct {
	ID                       uint   `gorm:"primaryKey"`
	GroupID                  uint   `gorm:"uniqueIndex:idx_group_model;index;not null"`
	RequestModel             string `gorm:"uniqueIndex:idx_group_model"`
	UpstreamModel            string
	Enabled                  bool            `gorm:"default:true"`
	ModelMultiplier          decimal.Decimal `gorm:"type:text"`
	InputPriceOverride       decimal.Decimal `gorm:"type:text"`
	OutputPriceOverride      decimal.Decimal `gorm:"type:text"`
	CachedInputPriceOverride decimal.Decimal `gorm:"type:text"`
	CreatedAt                time.Time
	UpdatedAt                time.Time
}

type ClientAPIKey struct {
	ID        uint   `gorm:"primaryKey"`
	KeyHash   string `gorm:"unique;not null"`
	Prefix    string
	Mask      string
	RevokedAt *time.Time
	CreatedAt time.Time
	UpdatedAt time.Time
}

type RequestLog struct {
	ID                uint   `gorm:"primaryKey"`
	RequestID         string `gorm:"uniqueIndex"`
	ClientKeyID       uint
	RequestModel      string
	UpstreamModel     string
	ProviderID        uint
	GroupID           uint
	IsStream          bool
	StatusCode        int
	InputTokens       int
	OutputTokens      int
	CachedInputTokens int
	EffectiveFactor   decimal.Decimal `gorm:"type:text"`
	EstimatedCNY      decimal.Decimal `gorm:"type:text"`
	Duration          int64
	FirstToken        int64
	Retry             int
	FailureReason     string
	CreatedAt         time.Time
}

type SystemSetting struct {
	ID    uint   `gorm:"primaryKey"`
	Key   string `gorm:"unique;not null"`
	Value string
}

type HealthCheckLog struct {
	ID         uint `gorm:"primaryKey"`
	ProviderID uint
	Status     string
	Error      string
	CreatedAt  time.Time
}
