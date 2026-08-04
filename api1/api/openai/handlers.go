package openai

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"strings"
	"time"

	"github.com/Ember1012/API-RateRoute/api/middleware"
	"github.com/Ember1012/API-RateRoute/internal/config"
	"github.com/Ember1012/API-RateRoute/internal/crypto"
	"github.com/Ember1012/API-RateRoute/internal/database"
	"github.com/Ember1012/API-RateRoute/internal/pricing"
	"github.com/Ember1012/API-RateRoute/internal/scheduler"
	"github.com/Ember1012/API-RateRoute/internal/upstream"
	"github.com/gin-gonic/gin"
	"github.com/shopspring/decimal"
	"gorm.io/gorm"
)

func RegisterOpenAIRoutes(r *gin.Engine, db *gorm.DB, cfg config.Config) {
	validator := func(ctx context.Context, rawKey string) (uint, error) {
		h := sha256.Sum256([]byte(rawKey))
		var key database.ClientAPIKey
		if err := db.Where("key_hash = ?", hex.EncodeToString(h[:])).First(&key).Error; err != nil {
			return 0, err
		}
		if key.RevokedAt != nil {
			return 0, fmt.Errorf("revoked")
		}
		return key.ID, nil
	}
	openai := r.Group("/v1")
	openai.Use(middleware.ClientAPIKey(validator))
	openai.GET("/models", modelsHandler(db))
	openai.POST("/chat/completions", chatCompletionsHandler(db, cfg))
}

func modelsHandler(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var models []database.GroupModel
		if err := db.Raw(`SELECT DISTINCT group_models.* FROM group_models JOIN groups ON groups.id=group_models.group_id JOIN providers ON providers.id=groups.provider_id WHERE group_models.enabled=? AND groups.enabled=? AND providers.enabled=? AND groups.status=? AND providers.status=?`, true, true, true, "available", "available").Scan(&models).Error; err != nil {
			c.JSON(http.StatusInternalServerError, openaiError("server_error", "server_error", "", "internal_error"))
			return
		}
		data := make([]gin.H, 0, len(models))
		for _, m := range models {
			data = append(data, gin.H{"id": m.RequestModel, "object": "model", "created": m.CreatedAt.Unix(), "owned_by": "system"})
		}
		c.JSON(http.StatusOK, gin.H{"object": "list", "data": data})
	}
}

type routeEntities struct {
	provider       database.Provider
	group          database.Group
	model          database.GroupModel
	providerSecret *database.ProviderSecret
	groupSecret    *database.GroupSecret
}

func chatCompletionsHandler(db *gorm.DB, cfg config.Config) gin.HandlerFunc {
	limiter := scheduler.NewGroupLimiter()
	transformer := upstream.NewRequestTransformer()
	return func(c *gin.Context) {
		started := time.Now()
		body, err := io.ReadAll(c.Request.Body)
		if err != nil {
			c.JSON(http.StatusBadRequest, openaiError("invalid_request_error", "invalid_request_error", "", "invalid_request"))
			return
		}
		var payload struct {
			Model  string `json:"model"`
			Stream bool   `json:"stream"`
		}
		if err := json.Unmarshal(body, &payload); err != nil || payload.Model == "" {
			c.JSON(http.StatusBadRequest, openaiError("invalid_request_error", "invalid_request_error", "", "invalid_request"))
			return
		}
		if payload.Stream {
			c.JSON(http.StatusBadRequest, openaiError("unsupported_feature", "unsupported_feature", "", "stream_not_supported"))
			return
		}

		var providers []database.Provider
		var groups []database.Group
		var models []database.GroupModel
		if err := db.Find(&providers).Error; err != nil || db.Find(&groups).Error != nil || db.Where("request_model = ?", payload.Model).Find(&models).Error != nil {
			c.JSON(http.StatusInternalServerError, openaiError("server_error", "server_error", "", "internal_error"))
			return
		}
		var providerSecrets []database.ProviderSecret
		var groupSecrets []database.GroupSecret
		if err := db.Find(&providerSecrets).Error; err != nil {
			c.JSON(http.StatusInternalServerError, openaiError("server_error", "server_error", "", "internal_error"))
			return
		}
		if err := db.Find(&groupSecrets).Error; err != nil {
			c.JSON(http.StatusInternalServerError, openaiError("server_error", "server_error", "", "internal_error"))
			return
		}
		ps := make(map[uint]*database.ProviderSecret)
		for i := range providerSecrets {
			ps[providerSecrets[i].ProviderID] = &providerSecrets[i]
		}
		gs := make(map[uint]*database.GroupSecret)
		for i := range groupSecrets {
			gs[groupSecrets[i].GroupID] = &groupSecrets[i]
		}
		providerStates := make([]scheduler.ProviderState, 0, len(providers))
		for _, p := range providers {
			_, ok := ps[p.ID]
			providerStates = append(providerStates, scheduler.ProviderState{ID: int(p.ID), Enabled: p.Enabled, Status: p.Status, BaseURL: p.BaseURL, CredentialsAvailable: ok, CreditUSDPerCNY: p.CreditUSDPerCNY})
		}
		groupStates := make([]scheduler.GroupState, 0, len(groups))
		for _, g := range groups {
			_, ok := gs[g.ID]
			var cooldown time.Time
			if g.CooldownUntil != nil {
				cooldown = *g.CooldownUntil
			}
			groupStates = append(groupStates, scheduler.GroupState{ID: int(g.ID), ProviderID: int(g.ProviderID), Enabled: g.Enabled, Status: g.Status, BaseURLOverride: g.BaseURLOverride, CredentialsAvailable: ok, Multiplier: g.Multiplier, Priority: g.Priority, MaxConcurrency: g.MaxConcurrency, CurrentConcurrency: g.CurrentConcurrency, ConsecutiveFailures: g.ConsecutiveFailures, CooldownUntil: cooldown})
		}
		modelStates := make([]scheduler.GroupModelState, 0, len(models))
		for _, m := range models {
			modelStates = append(modelStates, scheduler.GroupModelState{GroupID: int(m.GroupID), RequestModel: m.RequestModel, UpstreamModel: m.UpstreamModel, Enabled: m.Enabled, ModelMultiplier: m.ModelMultiplier})
		}
		candidates := scheduler.NewScheduler().BuildCandidates(payload.Model, providerStates, groupStates, modelStates, time.Now())
		if len(candidates) == 0 {
			c.JSON(http.StatusNotFound, openaiError("no_available_route", "no_available_route", "", "no_available_route"))
			return
		}
		key, err := crypto.DecodeKey(cfg.EncryptionKey)
		if err != nil {
			c.JSON(http.StatusBadGateway, openaiError("upstream_error", "server_error", "", "encryption_key"))
			return
		}
		entityByGroup := make(map[uint]routeEntities)
		for _, g := range groups {
			var p database.Provider
			if db.First(&p, g.ProviderID).Error != nil {
				continue
			}
			entityByGroup[g.ID] = routeEntities{provider: p, group: g, model: database.GroupModel{}}
			for _, m := range models {
				if m.GroupID == g.ID {
					entityByGroup[g.ID] = routeEntities{provider: p, group: g, model: m}
					break
				}
			}
			entityByGroup[g.ID] = routeEntities{provider: p, group: g, model: entityByGroup[g.ID].model, providerSecret: ps[p.ID], groupSecret: gs[g.ID]}
		}

		var finalStatus int
		var finalBody []byte
		var finalContentType, failureReason string
		var finalCandidate scheduler.RouteCandidate
		var finalModel database.GroupModel
		retry := 0
		for i, candidate := range candidates {
			if i >= 3 {
				break
			}
			e, ok := entityByGroup[uint(candidate.GroupID)]
			if !ok {
				continue
			}
			if !limiter.Acquire(candidate.GroupID, e.group.MaxConcurrency) {
				continue
			}
			attempt := i
			cfg, cfgErr := routeConfig(e, key)
			if cfgErr != nil {
				limiter.Release(candidate.GroupID)
				failureReason = cfgErr.Error()
				retry = attempt
				continue
			}
			clientReq, _ := http.NewRequestWithContext(c.Request.Context(), http.MethodPost, c.Request.URL.String(), bytes.NewReader(body))
			clientReq.Header = c.Request.Header.Clone()
			upstreamReq, buildErr := transformer.BuildRequest(c.Request.Context(), clientReq, candidate.UpstreamModel, cfg)
			if buildErr != nil {
				limiter.Release(candidate.GroupID)
				failureReason = buildErr.Error()
				retry = attempt
				continue
			}
			resp, execErr := transformer.Execute(c.Request.Context(), upstreamReq)
			var respBody []byte
			retryable := false
			if execErr != nil {
				failureReason = execErr.Error()
				retryable = true
			} else {
				respBody, _ = io.ReadAll(io.LimitReader(resp.Body, 64*1024))
				resp.Body.Close()
				finalStatus, finalBody, finalContentType = resp.StatusCode, respBody, resp.Header.Get("Content-Type")
				retryable = isRetryableResponse(resp.StatusCode, respBody)
				if !retryable {
					finalCandidate = candidate
					finalModel = e.model
					retry = attempt
					limiter.Release(candidate.GroupID)
					break
				}
				failureReason = fmt.Sprintf("upstream_status_%d", resp.StatusCode)
				if resp.StatusCode == http.StatusTooManyRequests {
					limiter.SetCooldown(candidate.GroupID, time.Now().Add(time.Duration(e.group.CooldownSeconds)*time.Second))
				}
			}
			limiter.Release(candidate.GroupID)
			finalCandidate = candidate
			finalModel = e.model
			retry = attempt
			if !retryable {
				break
			}
		}
		if finalStatus == 0 {
			finalStatus = http.StatusBadGateway
			finalBody = nil
		}
		logRequest(db, c, finalCandidate, finalModel, finalStatus, failureReason, retry, started, payload.Model, finalBody)
		if finalBody != nil {
			if finalContentType != "" {
				c.Header("Content-Type", finalContentType)
			}
			c.Data(finalStatus, finalContentType, finalBody)
			return
		}
		c.JSON(finalStatus, openaiError("upstream request failed", "server_error", "", "upstream_error"))
	}
}

func routeConfig(e routeEntities, key []byte) (upstream.UpstreamRouteConfig, error) {
	selector, err := groupSelector(e.group.SelectorType)
	if err != nil {
		return upstream.UpstreamRouteConfig{}, err
	}
	cfg := upstream.UpstreamRouteConfig{
		BaseURL:              e.group.BaseURLOverride,
		Selector:             selector,
		SelectorName:         e.group.SelectorName,
		ProviderHeaders:      map[string]string{},
		GroupHeadersOverride: map[string]string{},
		Timeout:              time.Duration(e.provider.TimeoutSeconds) * time.Second,
	}
	if cfg.BaseURL == "" {
		cfg.BaseURL = e.provider.BaseURL
	}
	if e.group.SelectorValueEncrypted != "" {
		cfg.SelectorValue, err = decryptString(key, e.group.SelectorValueEncrypted)
		if err != nil {
			return cfg, err
		}
	}
	if e.providerSecret != nil {
		cfg.ProviderAPIKey, err = decryptString(key, e.providerSecret.APIKeyEncrypted)
		if err != nil {
			return cfg, err
		}
		if err = decryptHeaders(key, e.providerSecret.ExtraHeadersEncrypted, cfg.ProviderHeaders); err != nil {
			return cfg, err
		}
	}
	if e.groupSecret != nil {
		cfg.GroupAPIKeyOverride, err = decryptString(key, e.groupSecret.APIKeyOverrideEncrypted)
		if err != nil {
			return cfg, err
		}
		if err = decryptHeaders(key, e.groupSecret.ExtraHeadersEncrypted, cfg.GroupHeadersOverride); err != nil {
			return cfg, err
		}
	}
	return cfg, nil
}

func groupSelector(value string) (upstream.GroupSelector, error) {
	switch strings.ToUpper(strings.TrimSpace(value)) {
	case "", "NONE":
		return upstream.GroupSelectorNone, nil
	case "HEADER":
		return upstream.GroupSelectorHeader, nil
	case "QUERY":
		return upstream.GroupSelectorQuery, nil
	case "MODEL_PREFIX":
		return upstream.GroupSelectorModelPrefix, nil
	case "MODEL_SUFFIX":
		return upstream.GroupSelectorModelSuffix, nil
	case "API_KEY":
		return upstream.GroupSelectorAPIKey, nil
	default:
		return upstream.GroupSelectorNone, fmt.Errorf("unknown group selector: %s", value)
	}
}

func decryptString(key []byte, value string) (string, error) {
	encoded, err := base64.StdEncoding.DecodeString(value)
	if err != nil {
		return "", err
	}
	raw, err := crypto.Decrypt(key, encoded)
	if err != nil {
		return "", err
	}
	return string(raw), nil
}
func decryptHeaders(key []byte, value string, out map[string]string) error {
	if value == "" {
		return nil
	}
	s, err := decryptString(key, value)
	if err != nil {
		return err
	}
	return json.Unmarshal([]byte(s), &out)
}
func isRetryableResponse(status int, body []byte) bool {
	if status >= 200 && status < 300 {
		return false
	}
	if status == 429 || status == 502 || status == 503 || status == 504 {
		return true
	}
	text := strings.ToLower(string(body))
	return status >= 500 && (strings.Contains(text, "insufficient balance") || strings.Contains(text, "余额不足"))
}

func logRequest(db *gorm.DB, c *gin.Context, candidate scheduler.RouteCandidate, groupModel database.GroupModel, status int, reason string, retry int, started time.Time, model string, body []byte) {
	var usage struct {
		Usage struct {
			InputTokens         int `json:"input_tokens"`
			PromptTokens        int `json:"prompt_tokens"`
			OutputTokens        int `json:"output_tokens"`
			CompletionTokens    int `json:"completion_tokens"`
			CachedTokens        int `json:"cached_tokens"`
			PromptTokensDetails struct {
				CachedTokens int `json:"cached_tokens"`
			} `json:"prompt_tokens_details"`
		} `json:"usage"`
	}
	_ = json.Unmarshal(body, &usage)
	input := usage.Usage.InputTokens
	if input == 0 {
		input = usage.Usage.PromptTokens
	}
	output := usage.Usage.OutputTokens
	if output == 0 {
		output = usage.Usage.CompletionTokens
	}
	cached := usage.Usage.CachedTokens
	if cached == 0 {
		cached = usage.Usage.PromptTokensDetails.CachedTokens
	}
	estimatedCNY := decimal.Zero
	if groupModel.InputPriceOverride.GreaterThan(decimal.Zero) && groupModel.OutputPriceOverride.GreaterThan(decimal.Zero) && groupModel.CachedInputPriceOverride.GreaterThan(decimal.Zero) {
		upstreamUSD := decimal.NewFromInt(int64(input)).Div(decimal.NewFromInt(1000000)).Mul(groupModel.InputPriceOverride)
		upstreamUSD = upstreamUSD.Add(decimal.NewFromInt(int64(output)).Div(decimal.NewFromInt(1000000)).Mul(groupModel.OutputPriceOverride))
		upstreamUSD = upstreamUSD.Add(decimal.NewFromInt(int64(cached)).Div(decimal.NewFromInt(1000000)).Mul(groupModel.CachedInputPriceOverride))
		estimatedCNY = pricing.NewPricing().EstimateCNYCost(upstreamUSD, candidate.Factor)
	}
	requestID, _ := c.Get("request_id")
	id, _ := requestID.(string)
	if id == "" {
		id = fmt.Sprintf("req_%d", time.Now().UnixNano())
	}
	db.Create(&database.RequestLog{RequestID: id, ClientKeyID: getClientID(c), RequestModel: model, UpstreamModel: candidate.UpstreamModel, ProviderID: uint(candidate.ProviderID), GroupID: uint(candidate.GroupID), StatusCode: status, InputTokens: input, OutputTokens: output, CachedInputTokens: cached, EffectiveFactor: candidate.Factor, EstimatedCNY: estimatedCNY, Retry: retry, Duration: time.Since(started).Milliseconds(), FailureReason: reason, CreatedAt: time.Now()})
}

func openaiError(message, errType, param, code string) gin.H {
	return gin.H{"error": gin.H{"message": message, "type": errType, "param": param, "code": code}}
}
func getClientID(c *gin.Context) uint {
	id, ok := c.GetUint(middleware.ContextClientAPIKeyID)
	if ok {
		return id
	}
	return 0
}
