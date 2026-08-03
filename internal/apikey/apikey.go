package apikey

import (
	"github.com/Ember1012/API-RateRoute/internal/database"
	"gorm.io/gorm"
)

type Repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) *Repository {
	return &Repository{db: db}
}

func (r *Repository) Create(k *database.ClientAPIKey) error {
	return r.db.Create(k).Error
}

func (r *Repository) GetByHash(hash string) (*database.ClientAPIKey, error) {
	var k database.ClientAPIKey
	if err := r.db.Where("key_hash = ?", hash).First(&k).Error; err != nil {
		return nil, err
	}
	return &k, nil
}

func (r *Repository) Update(k *database.ClientAPIKey) error {
	return r.db.Save(k).Error
}
