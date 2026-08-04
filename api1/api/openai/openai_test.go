package openai

import (
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/Ember1012/API-RateRoute/internal/config"
	"github.com/Ember1012/API-RateRoute/internal/crypto"
	"github.com/Ember1012/API-RateRoute/internal/database"
	"github.com/gin-gonic/gin"
	"github.com/shopspring/decimal"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

const clientKey = "test-client-key"

func newOpenAITest(t *testing.T) (*gorm.DB, *gin.Engine, config.Config) {
	t.Helper()
	keyBytes := []byte("01234567890123456789012345678901")
	cfg := config.Config{EncryptionKey: base64.StdEncoding.EncodeToString(keyBytes)}
	t.Setenv("ENCRYPTION_KEY", cfg.EncryptionKey)
	gin.SetMode(gin.TestMode)
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	if err != nil {
		t.Fatal(err)
	}
	if err := db.AutoMigrate(
		&database.Provider{}, &database.ProviderSecret{}, &database.Group{},
		&database.GroupSecret{}, &database.GroupModel{}, &database.ClientAPIKey{},
		&database.RequestLog{},
	); err != nil {
		t.Fatal(err)
	}
	hash := sha256.Sum256([]byte(clientKey))
	if err := db.Create(&database.ClientAPIKey{KeyHash: hex.EncodeToString(hash[:])}).Error; err != nil {
		t.Fatal(err)
	}
	router := gin.New()
	RegisterOpenAIRoutes(router, db, cfg)
	return db, router, cfg
}

func addRoute(t *testing.T, db *gorm.DB, baseURL string, n int) {
	t.Helper()
	provider := database.Provider{
		Name: "provider-" + string(rune('a'+n)), Code: "provider-" + string(rune('a'+n)),
		BaseURL: baseURL, Enabled: true, Status: "available", CreditUSDPerCNY: decimal.NewFromInt(1),
	}
	if err := db.Create(&provider).Error; err != nil {
		t.Fatal(err)
	}
	keyBytes := []byte("01234567890123456789012345678901")
	providerKey, err := crypto.Encrypt(keyBytes, []byte("upstream-key"))
	if err != nil {
		t.Fatal(err)
	}
	providerHeaders, err := crypto.Encrypt(keyBytes, []byte("{}"))
	if err != nil {
		t.Fatal(err)
	}
	if err := db.Create(&database.ProviderSecret{ProviderID: provider.ID, APIKeyEncrypted: base64.StdEncoding.EncodeToString(providerKey), ExtraHeadersEncrypted: base64.StdEncoding.EncodeToString(providerHeaders)}).Error; err != nil {
		t.Fatal(err)
	}
	group := database.Group{
		ProviderID: provider.ID, Name: "group-" + string(rune('a'+n)), Code: "group-" + string(rune('a'+n)),
		Multiplier: decimal.NewFromInt(int64(n + 1)), Enabled: true, Status: "available",
	}
	if err := db.Create(&group).Error; err != nil {
		t.Fatal(err)
	}
	emptyKey, err := crypto.Encrypt(keyBytes, nil)
	if err != nil {
		t.Fatal(err)
	}
	if err := db.Create(&database.GroupSecret{GroupID: group.ID, APIKeyOverrideEncrypted: base64.StdEncoding.EncodeToString(emptyKey), ExtraHeadersEncrypted: base64.StdEncoding.EncodeToString(providerHeaders)}).Error; err != nil {
		t.Fatal(err)
	}
	if err := db.Create(&database.GroupModel{GroupID: group.ID, RequestModel: "gpt-test", UpstreamModel: "upstream-model", Enabled: true, ModelMultiplier: decimal.NewFromInt(1)}).Error; err != nil {
		t.Fatal(err)
	}
}

func chatRequest(t *testing.T, router http.Handler) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(http.MethodPost, "/v1/chat/completions", strings.NewReader("{\"model\":\"gpt-test\",\"messages\":[{\"role\":\"user\",\"content\":\"prompt\"}]}"))
	req.Header.Set("Authorization", "Bearer "+clientKey)
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)
	return w
}

func assertRequestLog(t *testing.T, db *gorm.DB, status, retry int) {
	t.Helper()
	var logs []database.RequestLog
	if err := db.Find(&logs).Error; err != nil {
		t.Fatal(err)
	}
	if len(logs) != 1 || logs[0].StatusCode != status || logs[0].Retry != retry || logs[0].RequestModel != "gpt-test" {
		t.Fatalf("unexpected request log: %+v", logs)
	}
}

func TestChatCompletionsUsesBase64StoredSecrets(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if got := r.Header.Get("Authorization"); got != "Bearer upstream-key" {
			t.Fatalf("Authorization=%q", got)
		}
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"id":"ok"}`))
	}))
	defer server.Close()
	db, router, _ := newOpenAITest(t)
	addRoute(t, db, server.URL, 0)
	w := chatRequest(t, router)
	if w.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", w.Code, w.Body.String())
	}
}
func TestChatCompletions503FailsOverToSecond(t *testing.T) {
	var firstCalls, secondCalls atomic.Int32
	first := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		firstCalls.Add(1)
		w.WriteHeader(http.StatusServiceUnavailable)
	}))
	defer first.Close()
	second := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		secondCalls.Add(1)
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("{\"id\":\"ok\"}"))
	}))
	defer second.Close()
	db, router, _ := newOpenAITest(t)
	addRoute(t, db, first.URL, 0)
	addRoute(t, db, second.URL, 1)
	w := chatRequest(t, router)
	if w.Code != http.StatusOK || firstCalls.Load() != 1 || secondCalls.Load() != 1 {
		t.Fatalf("status=%d calls=%d/%d", w.Code, firstCalls.Load(), secondCalls.Load())
	}
	assertRequestLog(t, db, http.StatusOK, 1)
}

func TestChatCompletions400DoesNotFailover(t *testing.T) {
	var calls atomic.Int32
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		calls.Add(1)
		w.WriteHeader(http.StatusBadRequest)
		_, _ = w.Write([]byte("{\"error\":\"bad request\"}"))
	}))
	defer server.Close()
	db, router, _ := newOpenAITest(t)
	addRoute(t, db, server.URL, 0)
	addRoute(t, db, server.URL, 1)
	w := chatRequest(t, router)
	if w.Code != http.StatusBadRequest || calls.Load() != 1 {
		t.Fatalf("status=%d calls=%d", w.Code, calls.Load())
	}
	assertRequestLog(t, db, http.StatusBadRequest, 0)
}

func TestChatCompletions400InsufficientBalanceDoesNotFailover(t *testing.T) {
	var calls atomic.Int32
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		calls.Add(1)
		w.WriteHeader(http.StatusBadRequest)
		_, _ = w.Write([]byte(`{"error":"insufficient balance"}`))
	}))
	defer server.Close()
	db, router, _ := newOpenAITest(t)
	addRoute(t, db, server.URL, 0)
	addRoute(t, db, server.URL, 1)
	w := chatRequest(t, router)
	if w.Code != http.StatusBadRequest || calls.Load() != 1 {
		t.Fatalf("status=%d calls=%d", w.Code, calls.Load())
	}
	assertRequestLog(t, db, http.StatusBadRequest, 0)
}
func TestChatCompletionsStopsAfterThreeCandidates(t *testing.T) {
	var calls atomic.Int32
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		calls.Add(1)
		w.WriteHeader(http.StatusServiceUnavailable)
	}))
	defer server.Close()
	db, router, _ := newOpenAITest(t)
	for i := 0; i < 4; i++ {
		addRoute(t, db, server.URL, i)
	}
	w := chatRequest(t, router)
	if w.Code != http.StatusServiceUnavailable || calls.Load() != 3 {
		t.Fatalf("status=%d calls=%d", w.Code, calls.Load())
	}
	assertRequestLog(t, db, http.StatusServiceUnavailable, 2)
}
func TestChatCompletionsHeaderSelector(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if got := r.Header.Get("X-Group"); got != "vip" {
			t.Fatalf("X-Group=%q", got)
		}
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"id":"ok"}`))
	}))
	defer server.Close()
	db, router, cfg := newOpenAITest(t)
	addRoute(t, db, server.URL, 0)
	var group database.Group
	if err := db.First(&group).Error; err != nil {
		t.Fatal(err)
	}
	key, err := crypto.DecodeKey(cfg.EncryptionKey)
	if err != nil {
		t.Fatal(err)
	}
	selectorValue, err := crypto.Encrypt(key, []byte("vip"))
	if err != nil {
		t.Fatal(err)
	}
	if err := db.Model(&group).Updates(map[string]interface{}{
		"selector_type":            "HEADER",
		"selector_name":            "X-Group",
		"selector_value_encrypted": base64.StdEncoding.EncodeToString(selectorValue),
	}).Error; err != nil {
		t.Fatal(err)
	}
	w := chatRequest(t, router)
	if w.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", w.Code, w.Body.String())
	}
}

func TestRouteConfigUsesProviderTimeout(t *testing.T) {
	e := routeEntities{provider: database.Provider{TimeoutSeconds: 7}, group: database.Group{SelectorType: "NONE"}}
	cfg, err := routeConfig(e, []byte("01234567890123456789012345678901"))
	if err != nil {
		t.Fatal(err)
	}
	if cfg.Timeout != 7*time.Second {
		t.Fatalf("timeout=%s", cfg.Timeout)
	}
}

func TestChatCompletionsEstimatesCostWithPriceOverrides(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"id":"ok","usage":{"input_tokens":1000000,"output_tokens":2000000,"cached_tokens":500000}}`))
	}))
	defer server.Close()
	db, router, _ := newOpenAITest(t)
	addRoute(t, db, server.URL, 0)
	var groupModel database.GroupModel
	if err := db.First(&groupModel).Error; err != nil {
		t.Fatal(err)
	}
	if err := db.Model(&groupModel).Updates(map[string]interface{}{
		"input_price_override":        decimal.NewFromInt(1),
		"output_price_override":       decimal.NewFromInt(2),
		"cached_input_price_override": decimal.NewFromInt(3),
	}).Error; err != nil {
		t.Fatal(err)
	}
	w := chatRequest(t, router)
	if w.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", w.Code, w.Body.String())
	}
	var log database.RequestLog
	if err := db.First(&log).Error; err != nil {
		t.Fatal(err)
	}
	if !log.EstimatedCNY.Equal(decimal.NewFromFloat(6.5)) {
		t.Fatalf("estimated_cny=%s", log.EstimatedCNY)
	}
}

func TestChatCompletionsUnknownModelReturns404(t *testing.T) {
	var calls atomic.Int32
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { calls.Add(1); w.WriteHeader(http.StatusOK) }))
	defer server.Close()
	db, router, _ := newOpenAITest(t)
	addRoute(t, db, server.URL, 0)
	req := httptest.NewRequest(http.MethodPost, "/v1/chat/completions", strings.NewReader("{\"model\":\"not-configured\"}"))
	req.Header.Set("Authorization", "Bearer "+clientKey)
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)
	if w.Code != http.StatusNotFound || calls.Load() != 0 {
		t.Fatalf("status=%d calls=%d", w.Code, calls.Load())
	}
	var logs []database.RequestLog
	if err := db.Find(&logs).Error; err != nil {
		t.Fatal(err)
	}
	if len(logs) != 0 {
		t.Fatalf("unexpected logs: %+v", logs)
	}
}
