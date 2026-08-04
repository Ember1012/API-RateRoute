package crypto

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"encoding/base64"
	"errors"
	"fmt"
)

var ErrInvalidEncryptionKey = errors.New("encryption key must be base64 decoded to 32 bytes")

// DecodeKey decodes base64 ENCRYPTION_KEY to 32 bytes for AES-GCM
func DecodeKey(key string) ([]byte, error) {
	decoded, err := base64.StdEncoding.DecodeString(key)
	if err != nil {
		return nil, fmt.Errorf("base64 decode failed: %w", err)
	}
	if len(decoded) != 32 {
		return nil, ErrInvalidEncryptionKey
	}
	return decoded, nil
}

// Encrypt encrypts plaintext with AES-GCM; returns nonce + ciphertext (self-contained)
func Encrypt(key []byte, plaintext []byte) ([]byte, error) {
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	nonce := make([]byte, aead.NonceSize())
	if _, err := rand.Read(nonce); err != nil {
		return nil, err
	}
	ciphertext := aead.Seal(nonce, nonce, plaintext, nil)
	return ciphertext, nil
}

// Decrypt decrypts ciphertext; extracts nonce from prefix and verifies
func Decrypt(key []byte, ciphertext []byte) ([]byte, error) {
	if len(ciphertext) < 12 {
		return nil, errors.New("truncated ciphertext")
	}
	nonce := ciphertext[:12]
	rest := ciphertext[12:]
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	plaintext, err := aead.Open(nil, nonce, rest, nil)
	if err != nil {
		return nil, errors.New("decryption failed")
	}
	return plaintext, nil
}
