package modelroute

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

func (r *Repository) Create(m *database.GroupModel) error {
	return r.db.Create(m).Error
}

func (r *Repository) GetByGroupID(groupID uint) ([]database.GroupModel, error) {
	var ms []database.GroupModel
	if err := r.db.Where("group_id = ?", groupID).Find(&ms).Error; err != nil {
		return nil, err
	}
	return ms, nil
}
