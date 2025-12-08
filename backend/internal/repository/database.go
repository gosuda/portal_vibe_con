package repository

import (
	"database/sql"
	"log"

	_ "github.com/mattn/go-sqlite3"
)

func NewDatabase(dsn string) (*sql.DB, error) {
	db, err := sql.Open("sqlite3", dsn)
	if err != nil {
		return nil, err
	}

	if err := db.Ping(); err != nil {
		return nil, err
	}

	if err := migrate(db); err != nil {
		return nil, err
	}

	log.Println("Database connected and migrated successfully")
	return db, nil
}

func migrate(db *sql.DB) error {
	schema := `
	CREATE TABLE IF NOT EXISTS applications (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		name TEXT NOT NULL,
		email TEXT NOT NULL UNIQUE,
		phone TEXT NOT NULL,
		organization TEXT,
		role TEXT NOT NULL,
		participation_type TEXT NOT NULL,
		team_name TEXT,
		team_size INTEGER DEFAULT 1,
		looking_for_team INTEGER DEFAULT 0,
		skill_level TEXT NOT NULL,
		tech_stack TEXT DEFAULT '[]',
		used_portal INTEGER DEFAULT 0,
		github_url TEXT,
		source TEXT,
		tshirt_size TEXT,
		dietary TEXT,
		status TEXT DEFAULT 'pending',
		admin_notes TEXT,
		created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
		updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
	);

	CREATE INDEX IF NOT EXISTS idx_applications_email ON applications(email);
	CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);
	CREATE INDEX IF NOT EXISTS idx_applications_participation_type ON applications(participation_type);
	`

	_, err := db.Exec(schema)
	return err
}
