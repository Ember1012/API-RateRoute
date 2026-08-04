package app

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/Ember1012/API-RateRoute/api/middleware"
	"github.com/Ember1012/API-RateRoute/api/routes"
	"github.com/Ember1012/API-RateRoute/internal/config"
	"github.com/Ember1012/API-RateRoute/internal/database"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

func Run(cfg config.Config) error {
	db, err := database.InitDB(cfg.DatabasePath)
	if err != nil {
		return err
	}
	store := middleware.NewAdminSessionStore()
	r := gin.Default()
	r.Use(middleware.RequestID())
	r.Use(middleware.Recover())
	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok", "port": cfg.Port})
	})
	routes.Register(r, db, cfg, store)

	webDir := ""
	candidates := []string{"/app/web"}
	if workingDir, wdErr := os.Getwd(); wdErr == nil {
		candidates = append(candidates, filepath.Join(workingDir, "frontend", "dist"))
	}
	for _, candidate := range candidates {
		if info, statErr := os.Stat(candidate); statErr == nil && info.IsDir() {
			webDir = candidate
			break
		}
	}
	if webDir != "" {
		r.NoRoute(func(c *gin.Context) {
			if strings.HasPrefix(c.Request.URL.Path, "/api") ||
				strings.HasPrefix(c.Request.URL.Path, "/v1") ||
				c.Request.URL.Path == "/health" {
				c.Status(http.StatusNotFound)
				return
			}

			requested := filepath.Join(webDir, filepath.Clean("/"+c.Request.URL.Path))
			if fileInfo, fileErr := os.Stat(requested); fileErr == nil && !fileInfo.IsDir() {
				http.ServeFile(c.Writer, c.Request, requested)
				return
			}
			if strings.HasPrefix(c.Request.URL.Path, "/admin") {
				http.ServeFile(c.Writer, c.Request, filepath.Join(webDir, "index.html"))
				return
			}
			c.Status(http.StatusNotFound)
		})
	}

	return r.Run(":" + cfg.Port)
}
