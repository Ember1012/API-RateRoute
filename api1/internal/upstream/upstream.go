package upstream

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"
)

type GroupSelector string

const (
	GroupSelectorNone        GroupSelector = "NONE"
	GroupSelectorHeader      GroupSelector = "HEADER"
	GroupSelectorQuery       GroupSelector = "QUERY"
	GroupSelectorModelPrefix GroupSelector = "MODEL_PREFIX"
	GroupSelectorModelSuffix GroupSelector = "MODEL_SUFFIX"
	GroupSelectorAPIKey      GroupSelector = "API_KEY"
)

type UpstreamRouteConfig struct {
	BaseURL              string
	ProviderAPIKey       string
	ProviderHeaders      map[string]string
	GroupAPIKeyOverride  string
	GroupHeadersOverride map[string]string
	Selector             GroupSelector
	SelectorName         string
	SelectorValue        string
	Timeout              time.Duration
}

type RequestTransformer struct{}

func NewRequestTransformer() *RequestTransformer {
	return &RequestTransformer{}
}

func (t *RequestTransformer) BuildRequest(ctx context.Context, clientReq *http.Request, upstreamModel string, config UpstreamRouteConfig) (*http.Request, error) {
	// Read the body once, then restore it so a request can be transformed again.
	var clientBody map[string]json.RawMessage
	bodyBytes, err := io.ReadAll(clientReq.Body)
	if err != nil {
		return nil, err
	}
	clientReq.Body = io.NopCloser(bytes.NewReader(bodyBytes))
	if len(bytes.TrimSpace(bodyBytes)) == 0 {
		clientBody = make(map[string]json.RawMessage)
	} else if err := json.Unmarshal(bodyBytes, &clientBody); err != nil {
		return nil, err
	}

	// First determine finalModel according to selector
	finalModel := upstreamModel
	switch config.Selector {
	case GroupSelectorModelPrefix:
		if config.SelectorValue != "" {
			finalModel = config.SelectorValue + upstreamModel
		}
	case GroupSelectorModelSuffix:
		if config.SelectorValue != "" {
			finalModel = upstreamModel + config.SelectorValue
		}
	}

	// Set clientBody[model] using json.Marshal to generate value
	modelBytes, err := json.Marshal(finalModel)
	if err != nil {
		return nil, err
	}
	clientBody["model"] = json.RawMessage(modelBytes)

	// Marshal body to JSON
	bodyBytes, err = json.Marshal(clientBody)
	if err != nil {
		return nil, err
	}

	// Create new request with proper Body and ContentLength
	req := &http.Request{
		Method:        clientReq.Method,
		URL:           clientReq.URL,
		Header:        make(http.Header),
		Body:          io.NopCloser(bytes.NewReader(bodyBytes)),
		ContentLength: int64(len(bodyBytes)),
	}

	// Copy headers except hop/authentication-sensitive headers.
	for k, v := range clientReq.Header {
		switch {
		case strings.EqualFold(k, "Cookie"),
			strings.EqualFold(k, "Authorization"),
			strings.EqualFold(k, "Host"),
			strings.EqualFold(k, "Proxy-Authorization"):
			continue
		default:
			req.Header[k] = append([]string(nil), v...)
		}
	}

	// Apply BaseURL: if invalid return error, correctly concat base path with client path, retain query
	if config.BaseURL != "" {
		baseURL, err := url.Parse(config.BaseURL)
		if err != nil {
			return nil, fmt.Errorf("invalid BaseURL: %w", err)
		}
		// Concat base path and client path
		clientPath := clientReq.URL.Path
		if !strings.HasPrefix(clientPath, "/") {
			clientPath = "/" + clientPath
		}
		basePath := strings.TrimRight(baseURL.Path, "/")
		fullPath := basePath + clientPath
		req.URL = &url.URL{
			Scheme:   baseURL.Scheme,
			Host:     baseURL.Host,
			Path:     fullPath,
			RawQuery: clientReq.URL.RawQuery,
		}
	}

	// Apply provider headers first
	for k, v := range config.ProviderHeaders {
		req.Header.Set(k, v)
	}
	// Apply group headers
	for k, v := range config.GroupHeadersOverride {
		req.Header.Set(k, v)
	}

	// Authentication: group override else provider key
	authKey := config.GroupAPIKeyOverride
	if authKey == "" {
		authKey = config.ProviderAPIKey
	}
	if authKey != "" {
		req.Header.Set("Authorization", "Bearer "+authKey)
	}

	// Selector logic (for header, query, etc.)
	switch config.Selector {
	case GroupSelectorHeader:
		if config.SelectorName != "" {
			req.Header.Set(config.SelectorName, config.SelectorValue)
		}
	case GroupSelectorQuery:
		if config.SelectorName != "" && config.SelectorValue != "" {
			q := req.URL.Query()
			q.Set(config.SelectorName, config.SelectorValue)
			req.URL.RawQuery = q.Encode()
		}
	case GroupSelectorAPIKey:
		if config.SelectorValue != "" {
			req.Header.Set("Authorization", "Bearer "+config.SelectorValue)
		} else if authKey != "" {
			req.Header.Set("Authorization", "Bearer "+authKey)
		}
	}

	// Set Content-Type
	req.Header.Set("Content-Type", "application/json")
	req = req.WithContext(context.WithValue(req.Context(), requestTimeoutKey{}, config.Timeout))

	return req, nil
}

type requestTimeoutKey struct{}

func (t *RequestTransformer) Execute(ctx context.Context, req *http.Request) (*http.Response, error) {
	timeout, _ := req.Context().Value(requestTimeoutKey{}).(time.Duration)
	if timeout <= 0 {
		timeout = 30 * time.Second
	}
	requestContext, cancel := context.WithTimeout(ctx, timeout)
	defer cancel()
	client := &http.Client{}
	return client.Do(req.WithContext(requestContext))
}
