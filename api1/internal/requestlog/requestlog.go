package requestlog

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

func (r *Repository) Create(l *database.RequestLog) error {
	return r.db.Create(l).Error
}

func (r *Repository) List() ([]database.RequestLog, error) {
	var logs []database.RequestLog
	if err := r.db.Find(&logs).Error; err != nil {
		return nil, err
	}
	return logs, nil
}
