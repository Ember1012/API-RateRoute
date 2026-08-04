package middleware

import (
	"context"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

const ContextClientAPIKeyID = "client_api_key_id"

type ClientKeyValidator func(ctx context.Context, rawKey string) (uint, error)

func ClientAPIKey(validator ClientKeyValidator) gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			returnOpenAIError(c, "Missing Authorization header", "invalid_request_error", "", "missing_auth")
			return
		}

		parts := strings.SplitN(authHeader, " ", 2)
		if len(parts) != 2 || parts[0] != "Bearer" {
			returnOpenAIError(c, "Invalid Authorization header format", "invalid_request_error", "", "invalid_auth_format")
			return
		}

		rawKey := parts[1]
		id, err := validator(c.Request.Context(), rawKey)
		if err != nil {
			returnOpenAIError(c, "Invalid API key", "invalid_request_error", "", "invalid_api_key")
			return
		}

		c.Set(ContextClientAPIKeyID, id)
		c.Next()
	}
}

func returnOpenAIError(c *gin.Context, message, errType, param, code string) {
	c.JSON(http.StatusUnauthorized, gin.H{
		"error": gin.H{
			"message": message,
			"type":    errType,
			"param":   param,
			"code":    code,
		},
	})
}
