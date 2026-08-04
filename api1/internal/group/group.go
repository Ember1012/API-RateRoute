package group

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

func (r *Repository) Create(g *database.Group) error {
	return r.db.Create(g).Error
}

func (r *Repository) GetByID(id uint) (*database.Group, error) {
	var g database.Group
	if err := r.db.First(&g, id).Error; err != nil {
		return nil, err
	}
	return &g, nil
}

func (r *Repository) List() ([]database.Group, error) {
	var gs []database.Group
	if err := r.db.Find(&gs).Error; err != nil {
		return nil, err
	}
	return gs, nil
}
