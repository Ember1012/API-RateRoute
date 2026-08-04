package middleware

import (
	"github.com/gin-gonic/gin"
)

func RequestID() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Set("request_id", c.Request.Header.Get("X-Request-ID"))
		c.Next()
	}
}
