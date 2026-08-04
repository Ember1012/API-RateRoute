package config

import (
	"errors"
	"os"
)

type Config struct {
	Port          string
	DatabasePath  string
	EncryptionKey string
	AdminUsername string
	AdminPassword string
}

func Load() (Config, error) {
	port := getEnv("PORT", "8080")
	dbPath := getEnv("DATABASE_PATH", "./data/db.sqlite3")
	encKey := getEnv("ENCRYPTION_KEY", "")
	if encKey == "" {
		return Config{}, ErrMissingEncryptionKey
	}
	adminUser := getEnv("ADMIN_USERNAME", "admin")
	adminPass := getEnv("ADMIN_PASSWORD", "")
	if adminPass == "" {
		return Config{}, ErrMissingAdminPassword
	}
	return Config{
		Port:          port,
		DatabasePath:  dbPath,
		EncryptionKey: encKey,
		AdminUsername: adminUser,
		AdminPassword: adminPass,
	}, nil
}

func getEnv(key, defaultVal string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return defaultVal
}

var ErrMissingEncryptionKey = errors.New("encryption key is required")
var ErrMissingAdminPassword = errors.New("admin password is required")
