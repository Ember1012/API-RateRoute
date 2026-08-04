package database

import (
	"os"
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestDBInit(t *testing.T) {
	dbPath := "./testdata/test.db"
	os.Remove(dbPath)
	db, err := InitDB(dbPath)
	if err != nil {
		t.Fatal(err)
	}
	if db == nil {
		t.Fatal("db is nil")
	}
	sqlDB, _ := db.DB()
	sqlDB.Close()
	os.Remove(dbPath)
}

func TestDBInitRelativePath(t *testing.T) {
	dbPath := "relative-test.db"
	for _, path := range []string{dbPath, dbPath + "-wal", dbPath + "-shm"} {
		os.Remove(path)
	}
	defer func() {
		for _, path := range []string{dbPath, dbPath + "-wal", dbPath + "-shm"} {
			os.Remove(path)
		}
	}()

	db, err := InitDB(dbPath)
	if err != nil {
		t.Fatal(err)
	}
	if db == nil {
		t.Fatal("db is nil")
	}
	sqlDB, err := db.DB()
	if err != nil {
		t.Fatal(err)
	}
	if err := sqlDB.Close(); err != nil {
		t.Fatal(err)
	}
}

func TestMigrateConstraints(t *testing.T) {
	dbPath := "./testdata/test.db"
	os.Remove(dbPath)
	db, err := InitDB(dbPath)
	if err != nil {
		t.Fatal(err)
	}
	// Test group model unique by creating twice
	err = db.AutoMigrate(&GroupModel{})
	if err != nil {
		t.Fatal(err)
	}
	err = db.AutoMigrate(&GroupModel{})
	if err != nil {
		t.Fatal(err)
	}
	os.Remove(dbPath)
}

func TestGroupSelectorFieldsMigrate(t *testing.T) {
	dbPath := "./testdata/test.db"
	os.Remove(dbPath)
	defer os.Remove(dbPath)

	db, err := InitDB(dbPath)
	if err != nil {
		t.Fatal(err)
	}

	group := Group{
		ProviderID:             1,
		Code:                   "selector-group",
		SelectorType:           "HEADER",
		SelectorName:           "X-Group",
		SelectorValueEncrypted: "encrypted-selector-value",
	}
	if err := db.Create(&group).Error; err != nil {
		t.Fatal(err)
	}

	var migrated Group
	if err := db.First(&migrated, group.ID).Error; err != nil {
		t.Fatal(err)
	}
	assert.Equal(t, "HEADER", migrated.SelectorType)
	assert.Equal(t, "X-Group", migrated.SelectorName)
	assert.Equal(t, "encrypted-selector-value", migrated.SelectorValueEncrypted)

	var columnCount int64
	if err := db.Raw("SELECT COUNT(*) FROM pragma_table_info('groups') WHERE name IN (?, ?, ?)", "selector_type", "selector_name", "selector_value_encrypted").Scan(&columnCount).Error; err != nil {
		t.Fatal(err)
	}
	assert.Equal(t, int64(3), columnCount)
}

func TestCompositeUnique(t *testing.T) {
	dbPath := "./testdata/test.db"
	os.Remove(dbPath)
	db, err := InitDB(dbPath)
	if err != nil {
		t.Fatal(err)
	}
	// Test provider + code unique for Group
	err = db.AutoMigrate(&Group{})
	if err != nil {
		t.Fatal(err)
	}
	// Should allow different provider
	err = db.Create(&Group{ProviderID: 1, Code: "g1"})
	assert.NoError(t, err)
	err = db.Create(&Group{ProviderID: 2, Code: "g1"})
	assert.NoError(t, err)
	// Same provider same code should fail
	err = db.Create(&Group{ProviderID: 1, Code: "g1"})
	assert.Error(t, err)
	os.Remove(dbPath)
}
