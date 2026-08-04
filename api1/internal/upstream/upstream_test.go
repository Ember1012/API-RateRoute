package upstream

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestUpstreamRequestTransformer(t *testing.T) {
	transformer := NewRequestTransformer()

	clientReq := httptest.NewRequest("POST", "http://example.com/chat/completions", strings.NewReader(`{"model":"gpt-4","messages":[{"role":"user","content":"hi"}]}`))
	clientReq.Header.Set("Authorization", "Bearer real_key")
	clientReq.Header.Set("Content-Type", "application/json")

	tests := []struct {
		name          string
		config        UpstreamRouteConfig
		upstreamModel string
		wantModel     string
		wantAuth      string
		wantHeader    http.Header
	}{
		{
			name:          "NONE selector",
			config:        UpstreamRouteConfig{BaseURL: "http://upstream.com", Selector: GroupSelectorNone},
			upstreamModel: "gpt-4",
			wantModel:     "gpt-4",
		},
		{
			name:          "HEADER selector",
			config:        UpstreamRouteConfig{Selector: GroupSelectorHeader, SelectorName: "X-Group", SelectorValue: "vip"},
			upstreamModel: "gpt-4",
			wantHeader:    http.Header{"X-Group": []string{"vip"}},
		},
		{
			name:          "QUERY selector",
			config:        UpstreamRouteConfig{Selector: GroupSelectorQuery, SelectorName: "group", SelectorValue: "free"},
			upstreamModel: "gpt-4",
			wantHeader:    http.Header{"group": []string{"free"}},
		},
		{
			name:          "MODEL_PREFIX",
			config:        UpstreamRouteConfig{Selector: GroupSelectorModelPrefix, SelectorValue: "prefix-"},
			upstreamModel: "gpt-4",
			wantModel:     "prefix-gpt-4",
		},
		{
			name:          "MODEL_SUFFIX",
			config:        UpstreamRouteConfig{Selector: GroupSelectorModelSuffix, SelectorValue: "-suffix"},
			upstreamModel: "gpt-4",
			wantModel:     "gpt-4-suffix",
		},
		{
			name:          "API_KEY",
			config:        UpstreamRouteConfig{Selector: GroupSelectorAPIKey, SelectorValue: "override_key"},
			upstreamModel: "gpt-4",
			wantAuth:      "Bearer override_key",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req, err := transformer.BuildRequest(context.Background(), clientReq, tt.upstreamModel, tt.config)
			if err != nil {
				t.Fatal(err)
			}

			// Check BaseURL path concat and query (only if BaseURL provided)
			if tt.config.BaseURL != "" {
				if req.URL.Host != "upstream.com" {
					t.Errorf("BaseURL not applied, got %s", req.URL.Host)
				}
				if !strings.HasSuffix(req.URL.Path, clientReq.URL.Path) {
					t.Errorf("Path not concatenated, got %s", req.URL.Path)
				}
				if req.URL.RawQuery != clientReq.URL.RawQuery {
					t.Errorf("Query not retained, got %s", req.URL.RawQuery)
				}
			}

			// Check model in body
			if tt.wantModel != "" {
				bodyBytes, err := io.ReadAll(req.Body)
				if err != nil {
					t.Fatal(err)
				}
				req.Body = io.NopCloser(bytes.NewReader(bodyBytes)) // reset for other checks
				var bodyMap map[string]json.RawMessage
				if err := json.Unmarshal(bodyBytes, &bodyMap); err != nil {
					t.Fatal(err)
				}
				if model, ok := bodyMap["model"]; !ok {
					t.Errorf("No model in body")
				} else {
					var m string
					if err := json.Unmarshal(model, &m); err != nil {
						t.Fatal(err)
					}
					if m != tt.wantModel {
						t.Errorf("Model got %s, want %s", m, tt.wantModel)
					}
				}
			}

			if tt.wantAuth != "" {
				if auth := req.Header.Get("Authorization"); auth != tt.wantAuth {
					t.Errorf("Auth got %s, want %s", auth, tt.wantAuth)
				}
			}
			if tt.wantHeader != nil {
				for k, v := range tt.wantHeader {
					if tt.config.Selector == GroupSelectorQuery {
						if got := req.URL.Query().Get(k); got != v[0] {
							t.Errorf("Query %s got %s, want %s", k, got, v[0])
						}
						continue
					}
					if req.Header.Get(k) != v[0] {
						t.Errorf("Header %s got %s, want %s", k, req.Header.Get(k), v[0])
					}
				}
			}
		})
	}

	// Context test
	ctx, cancel := context.WithTimeout(context.Background(), 1*time.Second)
	defer cancel()
	_, err := transformer.BuildRequest(ctx, clientReq, "gpt-4", UpstreamRouteConfig{Selector: GroupSelectorNone})
	if err != nil {
		t.Error("Context test failed")
	}
}

func TestBuildRequestFiltersSensitiveClientHeaders(t *testing.T) {
	transformer := NewRequestTransformer()
	clientReq := httptest.NewRequest(http.MethodPost, "http://client.test/v1/chat/completions", strings.NewReader(`{"model":"gpt-4"}`))
	clientReq.Header.Set("Cookie", "admin_session=secret")
	clientReq.Header.Set("Authorization", "Bearer client-key")
	clientReq.Header.Set("Host", "client.test")
	clientReq.Header.Set("Proxy-Authorization", "Basic secret")
	clientReq.Header.Set("X-Request-ID", "request-123")

	upstreamReq, err := transformer.BuildRequest(context.Background(), clientReq, "gpt-4", UpstreamRouteConfig{})
	if err != nil {
		t.Fatal(err)
	}

	for _, header := range []string{"Cookie", "Authorization", "Host", "Proxy-Authorization"} {
		if value := upstreamReq.Header.Get(header); value != "" {
			t.Errorf("sensitive header %s was copied: %q", header, value)
		}
	}
	if value := upstreamReq.Header.Get("X-Request-ID"); value != "request-123" {
		t.Errorf("safe business header was not copied: %q", value)
	}
}

func TestExecuteUsesConfiguredTimeout(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		time.Sleep(200 * time.Millisecond)
		w.WriteHeader(http.StatusOK)
	}))
	defer server.Close()

	transformer := NewRequestTransformer()
	clientReq := httptest.NewRequest(http.MethodPost, "http://client.test/v1/chat/completions", strings.NewReader(`{"model":"gpt-4"}`))
	request, err := transformer.BuildRequest(context.Background(), clientReq, "gpt-4", UpstreamRouteConfig{BaseURL: server.URL, Timeout: 10 * time.Millisecond})
	if err != nil {
		t.Fatal(err)
	}
	started := time.Now()
	_, err = transformer.Execute(context.Background(), request)
	if err == nil {
		t.Fatal("expected configured timeout to cancel the request")
	}
	if elapsed := time.Since(started); elapsed >= 150*time.Millisecond {
		t.Fatalf("request was not cancelled promptly: %s", elapsed)
	}
}

func TestExecuteDefaultTimeout(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		time.Sleep(50 * time.Millisecond)
		w.WriteHeader(http.StatusOK)
	}))
	defer server.Close()

	transformer := NewRequestTransformer()
	clientReq := httptest.NewRequest(http.MethodPost, "http://client.test/v1/chat/completions", strings.NewReader(`{"model":"gpt-4"}`))
	request, err := transformer.BuildRequest(context.Background(), clientReq, "gpt-4", UpstreamRouteConfig{BaseURL: server.URL})
	if err != nil {
		t.Fatal(err)
	}
	response, err := transformer.Execute(context.Background(), request)
	if err != nil {
		t.Fatalf("default 30-second timeout should allow request: %v", err)
	}
	response.Body.Close()
}
