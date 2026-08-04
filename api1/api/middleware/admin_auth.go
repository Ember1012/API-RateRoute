package middleware

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"
	"sync"
	"time"

	"github.com/gin-gonic/gin"
)

type sessionInfo struct {
	expires time.Time
}

type AdminSessionStore struct {
	store map[string]sessionInfo
	mutex sync.Mutex
}

func NewAdminSessionStore() *AdminSessionStore {
	return &AdminSessionStore{
		store: make(map[string]sessionInfo),
	}
}

func (s *AdminSessionStore) Create() (string, time.Time, error) {
	var token [32]byte
	if _, err := rand.Read(token[:]); err != nil {
		return "", time.Time{}, err
	}
	tokenStr := hex.EncodeToString(token[:])
	hash := sha256.Sum256([]byte(tokenStr))
	hashStr := hex.EncodeToString(hash[:])
	expires := time.Now().Add(1 * time.Hour)
	s.mutex.Lock()
	defer s.mutex.Unlock()
	s.store[hashStr] = sessionInfo{
		expires: expires,
	}
	return tokenStr, expires, nil
}

func (s *AdminSessionStore) Validate(token string) bool {
	s.mutex.Lock()
	defer s.mutex.Unlock()
	h := sha256.Sum256([]byte(token))
	hashStr := hex.EncodeToString(h[:])
	info, ok := s.store[hashStr]
	if !ok {
		return false
	}
	if time.Now().After(info.expires) {
		delete(s.store, hashStr)
		return false
	}
	return true
}

func (s *AdminSessionStore) Revoke(token string) {
	s.mutex.Lock()
	defer s.mutex.Unlock()
	h := sha256.Sum256([]byte(token))
	hashStr := hex.EncodeToString(h[:])
	delete(s.store, hashStr)
}

func AdminAuth(store *AdminSessionStore) gin.HandlerFunc {
	return func(c *gin.Context) {
		token, err := c.Cookie("admin_session")
		if err != nil || !store.Validate(token) {
			c.JSON(401, gin.H{"success": false, "error": "unauthorized"})
			c.Abort()
			return
		}
		c.Next()
	}
}

func SetAdminSessionCookie(c *gin.Context, token string, expires time.Time) {
	secure := c.Request.TLS != nil || strings.EqualFold(strings.TrimSpace(strings.Split(c.GetHeader("X-Forwarded-Proto"), ",")[0]), "https")
	c.SetSameSite(http.SameSiteLaxMode)
	c.SetCookie("admin_session", token, int(time.Until(expires).Seconds()), "/", "", secure, true)
}

func ClearAdminSessionCookie(c *gin.Context) {
	secure := c.Request.TLS != nil || strings.EqualFold(strings.TrimSpace(strings.Split(c.GetHeader("X-Forwarded-Proto"), ",")[0]), "https")
	c.SetSameSite(http.SameSiteLaxMode)
	c.SetCookie("admin_session", "", -1, "/", "", secure, true)
}
