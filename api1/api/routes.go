package routes

import (
	"github.com/Ember1012/API-RateRoute/api/admin"
	"github.com/Ember1012/API-RateRoute/api/middleware"
	"github.com/Ember1012/API-RateRoute/api/openai"
	"github.com/Ember1012/API-RateRoute/internal/config"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

func Register(r *gin.Engine, db *gorm.DB, cfg config.Config, store *middleware.AdminSessionStore) {
	admin.RegisterAdminRoutes(r.Group("/api"), db, store, cfg)
	openai.RegisterOpenAIRoutes(r, db, cfg)
}
