package crypto

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestDecodeKey(t *testing.T) {
	key := "MTIzNDU2Nzg5MDEyMzQ1Njc4OTAxMjM0NTY3ODkwMTI="
	_, err := DecodeKey(key)
	assert.NoError(t, err)
}

func TestInvalidKey(t *testing.T) {
	_, err := DecodeKey("short")
	assert.Error(t, err)
}

func TestEncryptDecrypt(t *testing.T) {
	keyStr := "MTIzNDU2Nzg5MDEyMzQ1Njc4OTAxMjM0NTY3ODkwMTI="
	key, _ := DecodeKey(keyStr)
	plain := []byte("hello world")

	ct1, err := Encrypt(key, plain)
	assert.NoError(t, err)

	ct2, err := Encrypt(key, plain)
	assert.NoError(t, err)
	assert.NotEqual(t, ct1, ct2, "different ciphertexts")

	dec, err := Decrypt(key, ct1)
	assert.NoError(t, err)
	assert.Equal(t, plain, dec)

	// tamper
	tampered := append(ct1[:len(ct1)-1], 'x')
	_, err = Decrypt(key, tampered)
	assert.Error(t, err)
}
