package provider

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

func (r *Repository) Create(p *database.Provider) error {
	return r.db.Create(p).Error
}

func (r *Repository) GetByID(id uint) (*database.Provider, error) {
	var p database.Provider
	if err := r.db.First(&p, id).Error; err != nil {
		return nil, err
	}
	return &p, nil
}

func (r *Repository) GetByCode(code string) (*database.Provider, error) {
	var p database.Provider
	if err := r.db.Where("code = ?", code).First(&p).Error; err != nil {
		return nil, err
	}
	return &p, nil
}

func (r *Repository) List() ([]database.Provider, error) {
	var ps []database.Provider
	if err := r.db.Find(&ps).Error; err != nil {
		return nil, err
	}
	return ps, nil
}

func (r *Repository) Update(p *database.Provider) error {
	return r.db.Save(p).Error
}
