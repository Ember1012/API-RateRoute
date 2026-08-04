package admin

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"time"

	"github.com/Ember1012/API-RateRoute/api/middleware"
	"github.com/Ember1012/API-RateRoute/internal/config"
	"github.com/Ember1012/API-RateRoute/internal/crypto"
	"github.com/Ember1012/API-RateRoute/internal/database"
	"github.com/gin-gonic/gin"
	"github.com/shopspring/decimal"
	"gorm.io/gorm"
)

type APIResponse struct {
	Success bool        `json:"success"`
	Data    interface{} `json:"data,omitempty"`
	Error   string      `json:"error,omitempty"`
}

type LoginRequest struct {
	Username string `json:"username"`
	Password string `json:"password"`
}

func RegisterAdminRoutes(r *gin.RouterGroup, db *gorm.DB, store *middleware.AdminSessionStore, cfg config.Config) {
	admin := r.Group("/admin")
	{
		admin.POST("/login", loginHandler(store, cfg))
		admin.POST("/logout", logoutHandler(store))
		admin.GET("/session", sessionHandler(store))
		protected := admin.Group("", middleware.AdminAuth(store))
		{
			protected.GET("/providers", listProvidersHandler(db))
			protected.GET("/groups", listGroupsHandler(db))
			protected.GET("/models", listModelsHandler(db))
			protected.GET("/api-keys", listAPIKeysHandler(db))
			protected.GET("/requests", listRequestsHandler(db))
			protected.GET("/settings", listSettingsHandler(db))
			protected.POST("/providers", createProviderHandler(db, cfg))
			protected.PUT("/providers/:id", updateProviderHandler(db))
			protected.DELETE("/providers/:id", deleteProviderHandler(db))
			protected.GET("/providers/:id/groups", listProviderGroupsHandler(db))
			protected.POST("/groups", createGroupHandler(db, cfg))
			protected.GET("/groups/:id/models", listGroupModelsHandler(db))
			protected.POST("/models", createModelHandler(db, cfg))
			protected.POST("/api-keys", createAPIKeyHandler(db))
		}
	}
}

func loginHandler(store *middleware.AdminSessionStore, cfg config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req LoginRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid request"})
			return
		}
		if req.Username != cfg.AdminUsername || req.Password != cfg.AdminPassword {
			c.JSON(http.StatusUnauthorized, APIResponse{Success: false, Error: "invalid credentials"})
			return
		}
		token, expires, err := store.Create()
		if err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "session create failed"})
			return
		}
		middleware.SetAdminSessionCookie(c, token, expires)
		c.JSON(http.StatusOK, APIResponse{Success: true})
	}
}

func logoutHandler(store *middleware.AdminSessionStore) gin.HandlerFunc {
	return func(c *gin.Context) {
		token, _ := c.Cookie("admin_session")
		if token != "" {
			store.Revoke(token)
			middleware.ClearAdminSessionCookie(c)
		}
		c.JSON(http.StatusOK, APIResponse{Success: true})
	}
}

func sessionHandler(store *middleware.AdminSessionStore) gin.HandlerFunc {
	return func(c *gin.Context) {
		token, err := c.Cookie("admin_session")
		authenticated := err == nil && store.Validate(token)
		c.JSON(http.StatusOK, APIResponse{
			Success: true,
			Data:    map[string]bool{"authenticated": authenticated},
		})
	}
}

func listProvidersHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var providers []database.Provider
		if err := db.Find(&providers).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: err.Error()})
			return
		}
		// DTO without sensitive
		type providerDTO struct {
			ID              uint            `json:"id"`
			Name            string          `json:"name"`
			Code            string          `json:"code"`
			BaseURL         string          `json:"base_url"`
			Enabled         bool            `json:"enabled"`
			TimeoutSeconds  int             `json:"timeout_seconds"`
			MaxRetries      int             `json:"max_retries"`
			Status          string          `json:"status"`
			LastCheckAt     *time.Time      `json:"last_check_at,omitempty"`
			LastError       string          `json:"last_error,omitempty"`
			CreatedAt       time.Time       `json:"created_at"`
			UpdatedAt       time.Time       `json:"updated_at"`
			CreditUSDPerCNY decimal.Decimal `json:"credit_usd_per_cny"`
		}
		dtos := make([]providerDTO, len(providers))
		for i, p := range providers {
			dtos[i] = providerDTO{
				ID:              p.ID,
				Name:            p.Name,
				Code:            p.Code,
				BaseURL:         p.BaseURL,
				Enabled:         p.Enabled,
				TimeoutSeconds:  p.TimeoutSeconds,
				MaxRetries:      p.MaxRetries,
				Status:          p.Status,
				LastCheckAt:     p.LastCheckAt,
				LastError:       p.LastError,
				CreatedAt:       p.CreatedAt,
				UpdatedAt:       p.UpdatedAt,
				CreditUSDPerCNY: p.CreditUSDPerCNY,
			}
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: dtos})
	}
}

func listGroupsHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var groups []database.Group
		if err := db.Find(&groups).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: err.Error()})
			return
		}
		type groupDTO struct {
			ID                  uint            `json:"id"`
			ProviderID          uint            `json:"provider_id"`
			Name                string          `json:"name"`
			Code                string          `json:"code"`
			Multiplier          decimal.Decimal `json:"multiplier"`
			Enabled             bool            `json:"enabled"`
			Priority            int             `json:"priority"`
			MaxConcurrency      int             `json:"max_concurrency"`
			CooldownSeconds     int             `json:"cooldown_seconds"`
			BaseURLOverride     string          `json:"base_url_override,omitempty"`
			Status              string          `json:"status"`
			CurrentConcurrency  int             `json:"current_concurrency"`
			ConsecutiveFailures int             `json:"consecutive_failures"`
			CooldownUntil       *time.Time      `json:"cooldown_until,omitempty"`
			LastSuccessAt       *time.Time      `json:"last_success_at,omitempty"`
			LastFailureAt       *time.Time      `json:"last_failure_at,omitempty"`
			LastError           string          `json:"last_error,omitempty"`
			CreatedAt           time.Time       `json:"created_at"`
			UpdatedAt           time.Time       `json:"updated_at"`
		}
		dtos := make([]groupDTO, len(groups))
		for i, g := range groups {
			dtos[i] = groupDTO{
				ID:                  g.ID,
				ProviderID:          g.ProviderID,
				Name:                g.Name,
				Code:                g.Code,
				Multiplier:          g.Multiplier,
				Enabled:             g.Enabled,
				Priority:            g.Priority,
				MaxConcurrency:      g.MaxConcurrency,
				CooldownSeconds:     g.CooldownSeconds,
				BaseURLOverride:     g.BaseURLOverride,
				Status:              g.Status,
				CurrentConcurrency:  g.CurrentConcurrency,
				ConsecutiveFailures: g.ConsecutiveFailures,
				CooldownUntil:       g.CooldownUntil,
				LastSuccessAt:       g.LastSuccessAt,
				LastFailureAt:       g.LastFailureAt,
				LastError:           g.LastError,
				CreatedAt:           g.CreatedAt,
				UpdatedAt:           g.UpdatedAt,
			}
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: dtos})
	}
}

func listModelsHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var models []database.GroupModel
		if err := db.Find(&models).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: err.Error()})
			return
		}
		type modelDTO struct {
			ID                       uint            `json:"id"`
			GroupID                  uint            `json:"group_id"`
			RequestModel             string          `json:"request_model"`
			UpstreamModel            string          `json:"upstream_model,omitempty"`
			Enabled                  bool            `json:"enabled"`
			ModelMultiplier          decimal.Decimal `json:"model_multiplier"`
			InputPriceOverride       decimal.Decimal `json:"input_price_override,omitempty"`
			OutputPriceOverride      decimal.Decimal `json:"output_price_override,omitempty"`
			CachedInputPriceOverride decimal.Decimal `json:"cached_input_price_override,omitempty"`
			CreatedAt                time.Time       `json:"created_at"`
			UpdatedAt                time.Time       `json:"updated_at"`
		}
		dtos := make([]modelDTO, len(models))
		for i, m := range models {
			dtos[i] = modelDTO{
				ID:                       m.ID,
				GroupID:                  m.GroupID,
				RequestModel:             m.RequestModel,
				UpstreamModel:            m.UpstreamModel,
				Enabled:                  m.Enabled,
				ModelMultiplier:          m.ModelMultiplier,
				InputPriceOverride:       m.InputPriceOverride,
				OutputPriceOverride:      m.OutputPriceOverride,
				CachedInputPriceOverride: m.CachedInputPriceOverride,
				CreatedAt:                m.CreatedAt,
				UpdatedAt:                m.UpdatedAt,
			}
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: dtos})
	}
}

func listAPIKeysHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var keys []database.ClientAPIKey
		if err := db.Find(&keys).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: err.Error()})
			return
		}
		type keyDTO struct {
			ID        uint       `json:"id"`
			Prefix    string     `json:"prefix,omitempty"`
			Mask      string     `json:"mask,omitempty"`
			CreatedAt time.Time  `json:"created_at"`
			UpdatedAt time.Time  `json:"updated_at"`
			RevokedAt *time.Time `json:"revoked_at,omitempty"`
		}
		dtos := make([]keyDTO, len(keys))
		for i, k := range keys {
			dtos[i] = keyDTO{
				ID:        k.ID,
				Prefix:    k.Prefix,
				Mask:      k.Mask,
				CreatedAt: k.CreatedAt,
				UpdatedAt: k.UpdatedAt,
				RevokedAt: k.RevokedAt,
			}
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: dtos})
	}
}

func listRequestsHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var logs []database.RequestLog
		if err := db.Find(&logs).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: err.Error()})
			return
		}
		type requestDTO struct {
			ID                uint            `json:"id"`
			RequestID         string          `json:"request_id"`
			ClientKeyID       uint            `json:"client_key_id"`
			RequestModel      string          `json:"request_model"`
			UpstreamModel     string          `json:"upstream_model,omitempty"`
			ProviderID        uint            `json:"provider_id"`
			GroupID           uint            `json:"group_id"`
			IsStream          bool            `json:"is_stream"`
			StatusCode        int             `json:"status_code"`
			InputTokens       int             `json:"input_tokens"`
			OutputTokens      int             `json:"output_tokens"`
			CachedInputTokens int             `json:"cached_input_tokens"`
			EffectiveFactor   decimal.Decimal `json:"effective_factor"`
			EstimatedCNY      decimal.Decimal `json:"estimated_cny"`
			Duration          int64           `json:"duration"`
			FirstToken        int64           `json:"first_token"`
			Retry             int             `json:"retry"`
			FailureReason     string          `json:"failure_reason,omitempty"`
			CreatedAt         time.Time       `json:"created_at"`
		}
		dtos := make([]requestDTO, len(logs))
		for i, l := range logs {
			dtos[i] = requestDTO{
				ID:                l.ID,
				RequestID:         l.RequestID,
				ClientKeyID:       l.ClientKeyID,
				RequestModel:      l.RequestModel,
				UpstreamModel:     l.UpstreamModel,
				ProviderID:        l.ProviderID,
				GroupID:           l.GroupID,
				IsStream:          l.IsStream,
				StatusCode:        l.StatusCode,
				InputTokens:       l.InputTokens,
				OutputTokens:      l.OutputTokens,
				CachedInputTokens: l.CachedInputTokens,
				EffectiveFactor:   l.EffectiveFactor,
				EstimatedCNY:      l.EstimatedCNY,
				Duration:          l.Duration,
				FirstToken:        l.FirstToken,
				Retry:             l.Retry,
				FailureReason:     l.FailureReason,
				CreatedAt:         l.CreatedAt,
			}
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: dtos})
	}
}

func listSettingsHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var settings []database.SystemSetting
		if err := db.Find(&settings).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: err.Error()})
			return
		}
		type settingDTO struct {
			ID    uint   `json:"id"`
			Key   string `json:"key"`
			Value string `json:"value"`
		}
		dtos := make([]settingDTO, len(settings))
		for i, s := range settings {
			dtos[i] = settingDTO{
				ID:    s.ID,
				Key:   s.Key,
				Value: s.Value,
			}
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: dtos})
	}
}

func createProviderHandler(db *gorm.DB, cfg config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		// parse decimal string
		var req struct {
			Name            string `json:"name"`
			Code            string `json:"code"`
			BaseURL         string `json:"base_url"`
			Enabled         bool   `json:"enabled"`
			TimeoutSeconds  int    `json:"timeout_seconds"`
			MaxRetries      int    `json:"max_retries"`
			CreditUSDPerCNY string `json:"credit_usd_per_cny"`
			APIKey          string `json:"api_key"`
			ExtraHeaders    string `json:"extra_headers"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid request"})
			return
		}
		var headers map[string]string
		if req.ExtraHeaders == "" {
			req.ExtraHeaders = "{}"
		}
		if err := json.Unmarshal([]byte(req.ExtraHeaders), &headers); err != nil || headers == nil {
			c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid request"})
			return
		}
		key, err := crypto.DecodeKey(cfg.EncryptionKey)
		if err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "create provider failed"})
			return
		}
		apiKeyEncrypted, err := crypto.Encrypt(key, []byte(req.APIKey))
		if err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "create provider failed"})
			return
		}
		extraHeadersEncrypted, err := crypto.Encrypt(key, []byte(req.ExtraHeaders))
		if err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "create provider failed"})
			return
		}
		decimalVal, err := decimal.NewFromString(req.CreditUSDPerCNY)
		if err != nil {
			c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid decimal"})
			return
		}
		provider := database.Provider{
			Name:            req.Name,
			Code:            req.Code,
			BaseURL:         req.BaseURL,
			Enabled:         req.Enabled,
			TimeoutSeconds:  req.TimeoutSeconds,
			MaxRetries:      req.MaxRetries,
			CreditUSDPerCNY: decimalVal,
			Status:          "available",
		}
		if err := db.Transaction(func(tx *gorm.DB) error {
			if err := tx.Create(&provider).Error; err != nil {
				return err
			}
			return tx.Create(&database.ProviderSecret{ProviderID: provider.ID, APIKeyEncrypted: base64.StdEncoding.EncodeToString(apiKeyEncrypted), ExtraHeadersEncrypted: base64.StdEncoding.EncodeToString(extraHeadersEncrypted)}).Error
		}); err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "create provider failed"})
			return
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: provider})
	}
}

func createGroupHandler(db *gorm.DB, cfg config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req struct {
			ProviderID      uint   `json:"provider_id"`
			Name            string `json:"name"`
			Code            string `json:"code"`
			Multiplier      string `json:"multiplier"`
			Enabled         bool   `json:"enabled"`
			Priority        int    `json:"priority"`
			MaxConcurrency  int    `json:"max_concurrency"`
			CooldownSeconds int    `json:"cooldown_seconds"`
			BaseURLOverride string `json:"base_url_override,omitempty"`
			APIKeyOverride  string `json:"api_key_override"`
			ExtraHeaders    string `json:"extra_headers"`
			SelectorType    string `json:"selector_type"`
			SelectorName    string `json:"selector_name"`
			SelectorValue   string `json:"selector_value"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid request"})
			return
		}
		mult, err := decimal.NewFromString(req.Multiplier)
		if err != nil {
			c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid decimal"})
			return
		}
		var headers map[string]string
		if req.ExtraHeaders == "" {
			req.ExtraHeaders = "{}"
		}
		if err := json.Unmarshal([]byte(req.ExtraHeaders), &headers); err != nil || headers == nil {
			c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid request"})
			return
		}
		key, err := crypto.DecodeKey(cfg.EncryptionKey)
		if err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "create group failed"})
			return
		}
		apiKeyEncrypted, err := crypto.Encrypt(key, []byte(req.APIKeyOverride))
		if err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "create group failed"})
			return
		}
		extraHeadersEncrypted, err := crypto.Encrypt(key, []byte(req.ExtraHeaders))
		if err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "create group failed"})
			return
		}
		selectorValueEncrypted, err := crypto.Encrypt(key, []byte(req.SelectorValue))
		if err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "create group failed"})
			return
		}
		group := database.Group{
			ProviderID:             req.ProviderID,
			Name:                   req.Name,
			Code:                   req.Code,
			Multiplier:             mult,
			Enabled:                req.Enabled,
			Priority:               req.Priority,
			MaxConcurrency:         req.MaxConcurrency,
			CooldownSeconds:        req.CooldownSeconds,
			BaseURLOverride:        req.BaseURLOverride,
			SelectorType:           req.SelectorType,
			SelectorName:           req.SelectorName,
			SelectorValueEncrypted: base64.StdEncoding.EncodeToString(selectorValueEncrypted),
			Status:                 "available",
		}
		if err := db.Transaction(func(tx *gorm.DB) error {
			if err := tx.Create(&group).Error; err != nil {
				return err
			}
			return tx.Create(&database.GroupSecret{GroupID: group.ID, APIKeyOverrideEncrypted: base64.StdEncoding.EncodeToString(apiKeyEncrypted), ExtraHeadersEncrypted: base64.StdEncoding.EncodeToString(extraHeadersEncrypted)}).Error
		}); err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "create group failed"})
			return
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: group})
	}
}

func updateProviderHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		id := c.Param("id")
		var provider database.Provider
		if err := db.First(&provider, id).Error; err != nil {
			if err == gorm.ErrRecordNotFound {
				c.JSON(http.StatusNotFound, APIResponse{Success: false, Error: "provider not found"})
				return
			}
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "provider query failed"})
			return
		}
		var req struct {
			Name            *string `json:"name"`
			Code            *string `json:"code"`
			BaseURL         *string `json:"base_url"`
			Enabled         *bool   `json:"enabled"`
			TimeoutSeconds  *int    `json:"timeout_seconds"`
			MaxRetries      *int    `json:"max_retries"`
			CreditUSDPerCNY *string `json:"credit_usd_per_cny"`
			Status          *string `json:"status"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid request"})
			return
		}
		updates := make(map[string]interface{})
		if req.Name != nil {
			updates["name"] = *req.Name
		}
		if req.Code != nil {
			updates["code"] = *req.Code
		}
		if req.BaseURL != nil {
			updates["base_url"] = *req.BaseURL
		}
		if req.Enabled != nil {
			updates["enabled"] = *req.Enabled
		}
		if req.TimeoutSeconds != nil {
			updates["timeout_seconds"] = *req.TimeoutSeconds
		}
		if req.MaxRetries != nil {
			updates["max_retries"] = *req.MaxRetries
		}
		if req.Status != nil {
			updates["status"] = *req.Status
		}
		if req.CreditUSDPerCNY != nil {
			value, err := decimal.NewFromString(*req.CreditUSDPerCNY)
			if err != nil {
				c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid decimal"})
				return
			}
			updates["credit_usd_per_cny"] = value
		}
		if len(updates) > 0 && db.Model(&provider).Updates(updates).Error != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "provider update failed"})
			return
		}
		if err := db.First(&provider, id).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "provider query failed"})
			return
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: safeProviderDTO(provider)})
	}
}

func deleteProviderHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var provider database.Provider
		if err := db.First(&provider, c.Param("id")).Error; err != nil {
			if err == gorm.ErrRecordNotFound {
				c.JSON(http.StatusNotFound, APIResponse{Success: false, Error: "provider not found"})
				return
			}
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "provider query failed"})
			return
		}
		if err := db.Delete(&provider).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "provider delete failed"})
			return
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: map[string]uint{"id": provider.ID}})
	}
}

func listProviderGroupsHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var provider database.Provider
		if err := db.First(&provider, c.Param("id")).Error; err != nil {
			if err == gorm.ErrRecordNotFound {
				c.JSON(http.StatusNotFound, APIResponse{Success: false, Error: "provider not found"})
				return
			}
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "provider query failed"})
			return
		}
		var groups []database.Group
		if err := db.Where("provider_id = ?", provider.ID).Find(&groups).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "groups query failed"})
			return
		}
		dtos := make([]groupDTO, len(groups))
		for i, group := range groups {
			dtos[i] = safeGroupDTO(group)
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: dtos})
	}
}

func listGroupModelsHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var group database.Group
		if err := db.First(&group, c.Param("id")).Error; err != nil {
			if err == gorm.ErrRecordNotFound {
				c.JSON(http.StatusNotFound, APIResponse{Success: false, Error: "group not found"})
				return
			}
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "group query failed"})
			return
		}
		var models []database.GroupModel
		if err := db.Where("group_id = ?", group.ID).Find(&models).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "models query failed"})
			return
		}
		dtos := make([]modelDTO, len(models))
		for i, model := range models {
			dtos[i] = safeModelDTO(model)
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: dtos})
	}
}

type providerDTO struct {
	ID              uint            `json:"id"`
	Name            string          `json:"name"`
	Code            string          `json:"code"`
	BaseURL         string          `json:"base_url"`
	Enabled         bool            `json:"enabled"`
	TimeoutSeconds  int             `json:"timeout_seconds"`
	MaxRetries      int             `json:"max_retries"`
	Status          string          `json:"status"`
	LastCheckAt     *time.Time      `json:"last_check_at,omitempty"`
	LastError       string          `json:"last_error,omitempty"`
	CreatedAt       time.Time       `json:"created_at"`
	UpdatedAt       time.Time       `json:"updated_at"`
	CreditUSDPerCNY decimal.Decimal `json:"credit_usd_per_cny"`
}
type groupDTO struct {
	ID                  uint            `json:"id"`
	ProviderID          uint            `json:"provider_id"`
	Name                string          `json:"name"`
	Code                string          `json:"code"`
	Multiplier          decimal.Decimal `json:"multiplier"`
	Enabled             bool            `json:"enabled"`
	Priority            int             `json:"priority"`
	MaxConcurrency      int             `json:"max_concurrency"`
	CooldownSeconds     int             `json:"cooldown_seconds"`
	BaseURLOverride     string          `json:"base_url_override,omitempty"`
	Status              string          `json:"status"`
	CurrentConcurrency  int             `json:"current_concurrency"`
	ConsecutiveFailures int             `json:"consecutive_failures"`
	CooldownUntil       *time.Time      `json:"cooldown_until,omitempty"`
	LastSuccessAt       *time.Time      `json:"last_success_at,omitempty"`
	LastFailureAt       *time.Time      `json:"last_failure_at,omitempty"`
	LastError           string          `json:"last_error,omitempty"`
	CreatedAt           time.Time       `json:"created_at"`
	UpdatedAt           time.Time       `json:"updated_at"`
}
type modelDTO struct {
	ID                       uint            `json:"id"`
	GroupID                  uint            `json:"group_id"`
	RequestModel             string          `json:"request_model"`
	UpstreamModel            string          `json:"upstream_model,omitempty"`
	Enabled                  bool            `json:"enabled"`
	ModelMultiplier          decimal.Decimal `json:"model_multiplier"`
	InputPriceOverride       decimal.Decimal `json:"input_price_override,omitempty"`
	OutputPriceOverride      decimal.Decimal `json:"output_price_override,omitempty"`
	CachedInputPriceOverride decimal.Decimal `json:"cached_input_price_override,omitempty"`
	CreatedAt                time.Time       `json:"created_at"`
	UpdatedAt                time.Time       `json:"updated_at"`
}

func safeProviderDTO(p database.Provider) providerDTO {
	return providerDTO{p.ID, p.Name, p.Code, p.BaseURL, p.Enabled, p.TimeoutSeconds, p.MaxRetries, p.Status, p.LastCheckAt, p.LastError, p.CreatedAt, p.UpdatedAt, p.CreditUSDPerCNY}
}
func safeGroupDTO(g database.Group) groupDTO {
	return groupDTO{g.ID, g.ProviderID, g.Name, g.Code, g.Multiplier, g.Enabled, g.Priority, g.MaxConcurrency, g.CooldownSeconds, g.BaseURLOverride, g.Status, g.CurrentConcurrency, g.ConsecutiveFailures, g.CooldownUntil, g.LastSuccessAt, g.LastFailureAt, g.LastError, g.CreatedAt, g.UpdatedAt}
}
func safeModelDTO(m database.GroupModel) modelDTO {
	return modelDTO{m.ID, m.GroupID, m.RequestModel, m.UpstreamModel, m.Enabled, m.ModelMultiplier, m.InputPriceOverride, m.OutputPriceOverride, m.CachedInputPriceOverride, m.CreatedAt, m.UpdatedAt}
}
func createModelHandler(db *gorm.DB, cfg config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req struct {
			GroupID                  uint   `json:"group_id"`
			RequestModel             string `json:"request_model"`
			UpstreamModel            string `json:"upstream_model,omitempty"`
			Enabled                  bool   `json:"enabled"`
			ModelMultiplier          string `json:"model_multiplier"`
			InputPriceOverride       string `json:"input_price_override,omitempty"`
			OutputPriceOverride      string `json:"output_price_override,omitempty"`
			CachedInputPriceOverride string `json:"cached_input_price_override,omitempty"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid request"})
			return
		}
		mult, err := decimal.NewFromString(req.ModelMultiplier)
		if err != nil {
			c.JSON(http.StatusBadRequest, APIResponse{Success: false, Error: "invalid decimal"})
			return
		}
		model := database.GroupModel{
			GroupID:                  req.GroupID,
			RequestModel:             req.RequestModel,
			UpstreamModel:            req.UpstreamModel,
			Enabled:                  req.Enabled,
			ModelMultiplier:          mult,
			InputPriceOverride:       parseDecimalOrZero(req.InputPriceOverride),
			OutputPriceOverride:      parseDecimalOrZero(req.OutputPriceOverride),
			CachedInputPriceOverride: parseDecimalOrZero(req.CachedInputPriceOverride),
		}
		if err := db.Create(&model).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: err.Error()})
			return
		}
		c.JSON(http.StatusOK, APIResponse{Success: true, Data: model})
	}
}

func parseDecimalOrZero(s string) decimal.Decimal {
	if s == "" {
		return decimal.Zero
	}
	d, err := decimal.NewFromString(s)
	if err != nil {
		return decimal.Zero
	}
	return d
}

func createAPIKeyHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		// generate arr_ key
		keyBytes := make([]byte, 16)
		if _, err := rand.Read(keyBytes); err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: "rand failed"})
			return
		}
		key := "arr_" + hex.EncodeToString(keyBytes)
		hash := sha256.Sum256([]byte(key))
		hashStr := hex.EncodeToString(hash[:])
		prefix := key[:6] // e.g. arr_abc
		mask := "****"    // simple mask
		now := time.Now()
		apikey := database.ClientAPIKey{
			KeyHash:   hashStr,
			Prefix:    prefix,
			Mask:      mask,
			CreatedAt: now,
			UpdatedAt: now,
		}
		if err := db.Create(&apikey).Error; err != nil {
			c.JSON(http.StatusInternalServerError, APIResponse{Success: false, Error: err.Error()})
			return
		}
		c.JSON(http.StatusOK, APIResponse{
			Success: true,
			Data:    map[string]string{"key": key},
		})
	}
}

// stub for other POST if needed, but task specifies those

func gofmtRun() {
	// to run gofmt
}
