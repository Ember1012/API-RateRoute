package settings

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

func (r *Repository) Get(key string) (database.SystemSetting, error) {
	var s database.SystemSetting
	if err := r.db.Where("key = ?", key).First(&s).Error; err != nil {
		return s, err
	}
	return s, nil
}

func (r *Repository) Set(key, value string) error {
	return r.db.Save(&database.SystemSetting{Key: key, Value: value}).Error
}
