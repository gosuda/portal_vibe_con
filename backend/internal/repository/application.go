package repository

import (
	"database/sql"
	"fmt"
	"strings"
	"time"

	"github.com/gosuda/portal-vibecon/internal/model"
)

type ApplicationRepository struct {
	db *sql.DB
}

func NewApplicationRepository(db *sql.DB) *ApplicationRepository {
	return &ApplicationRepository{db: db}
}

func (r *ApplicationRepository) Create(input *model.ApplicationInput, hashedPassword string) (*model.Application, error) {
	query := `
		INSERT INTO applications (
			nickname, email, password, description, portal_url, status, created_at, updated_at
		) VALUES (?, ?, ?, ?, ?, 'pending', ?, ?)
	`

	now := time.Now()
	result, err := r.db.Exec(query,
		input.Nickname, input.Email, hashedPassword, input.Description, input.PortalURL, now, now,
	)
	if err != nil {
		return nil, err
	}

	id, err := result.LastInsertId()
	if err != nil {
		return nil, err
	}

	return r.GetByID(uint(id))
}

func (r *ApplicationRepository) GetByID(id uint) (*model.Application, error) {
	query := `
		SELECT id, nickname, email, description, portal_url, status, admin_notes, created_at, updated_at
		FROM applications WHERE id = ?
	`

	var app model.Application
	var description, portalURL, adminNotes sql.NullString

	err := r.db.QueryRow(query, id).Scan(
		&app.ID, &app.Nickname, &app.Email, &description, &portalURL,
		&app.Status, &adminNotes, &app.CreatedAt, &app.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}

	app.Description = description.String
	app.PortalURL = portalURL.String
	app.AdminNotes = adminNotes.String

	return &app, nil
}

func (r *ApplicationRepository) GetByEmail(email string) (*model.Application, error) {
	query := `
		SELECT id, nickname, email, description, portal_url, status, admin_notes, created_at, updated_at
		FROM applications WHERE email = ?
	`

	var app model.Application
	var description, portalURL, adminNotes sql.NullString

	err := r.db.QueryRow(query, email).Scan(
		&app.ID, &app.Nickname, &app.Email, &description, &portalURL,
		&app.Status, &adminNotes, &app.CreatedAt, &app.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}

	app.Description = description.String
	app.PortalURL = portalURL.String
	app.AdminNotes = adminNotes.String

	return &app, nil
}

func (r *ApplicationRepository) GetByNickname(nickname string) (*model.Application, error) {
	query := `
		SELECT id, nickname, email, description, portal_url, status, admin_notes, created_at, updated_at
		FROM applications WHERE nickname = ?
	`

	var app model.Application
	var description, portalURL, adminNotes sql.NullString

	err := r.db.QueryRow(query, nickname).Scan(
		&app.ID, &app.Nickname, &app.Email, &description, &portalURL,
		&app.Status, &adminNotes, &app.CreatedAt, &app.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}

	app.Description = description.String
	app.PortalURL = portalURL.String
	app.AdminNotes = adminNotes.String

	return &app, nil
}

func (r *ApplicationRepository) GetPasswordByEmail(email string) (string, error) {
	var password string
	err := r.db.QueryRow("SELECT password FROM applications WHERE email = ?", email).Scan(&password)
	return password, err
}

func (r *ApplicationRepository) Update(email string, input *model.ApplicationUpdateInput) (*model.Application, error) {
	query := `
		UPDATE applications
		SET nickname = ?, description = ?, portal_url = ?, updated_at = ?
		WHERE email = ?
	`

	_, err := r.db.Exec(query,
		input.Nickname, input.Description, input.PortalURL, time.Now(), email,
	)
	if err != nil {
		return nil, err
	}

	return r.GetByEmail(email)
}

func (r *ApplicationRepository) List(filter *model.ApplicationFilter) ([]model.ApplicationPublic, int, error) {
	var conditions []string
	var args []interface{}

	// 공개 목록은 승인된 것과 대기중인 것 표시 (거부된 것 제외)
	conditions = append(conditions, "status != 'rejected'")

	if filter.Search != "" {
		conditions = append(conditions, "(nickname LIKE ? OR description LIKE ?)")
		searchTerm := "%" + filter.Search + "%"
		args = append(args, searchTerm, searchTerm)
	}

	whereClause := ""
	if len(conditions) > 0 {
		whereClause = "WHERE " + strings.Join(conditions, " AND ")
	}

	countQuery := fmt.Sprintf("SELECT COUNT(*) FROM applications %s", whereClause)
	var total int
	if err := r.db.QueryRow(countQuery, args...).Scan(&total); err != nil {
		return nil, 0, err
	}

	if filter.PageSize <= 0 {
		filter.PageSize = 20
	}
	if filter.Page <= 0 {
		filter.Page = 1
	}
	offset := (filter.Page - 1) * filter.PageSize

	query := fmt.Sprintf(`
		SELECT id, nickname, description, portal_url
		FROM applications %s
		ORDER BY created_at DESC
		LIMIT ? OFFSET ?
	`, whereClause)

	args = append(args, filter.PageSize, offset)
	rows, err := r.db.Query(query, args...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()

	var applications []model.ApplicationPublic
	for rows.Next() {
		var app model.ApplicationPublic
		var description, portalURL sql.NullString

		err := rows.Scan(
			&app.ID, &app.Nickname, &description, &portalURL,
		)
		if err != nil {
			return nil, 0, err
		}

		app.Description = description.String
		app.PortalURL = portalURL.String
		applications = append(applications, app)
	}

	return applications, total, nil
}

func (r *ApplicationRepository) ListAll(filter *model.ApplicationFilter) ([]model.ApplicationAdmin, int, error) {
	var conditions []string
	var args []interface{}

	if filter.Status != "" {
		conditions = append(conditions, "status = ?")
		args = append(args, filter.Status)
	}
	if filter.Search != "" {
		conditions = append(conditions, "(nickname LIKE ? OR email LIKE ? OR description LIKE ?)")
		searchTerm := "%" + filter.Search + "%"
		args = append(args, searchTerm, searchTerm, searchTerm)
	}

	whereClause := ""
	if len(conditions) > 0 {
		whereClause = "WHERE " + strings.Join(conditions, " AND ")
	}

	countQuery := fmt.Sprintf("SELECT COUNT(*) FROM applications %s", whereClause)
	var total int
	if err := r.db.QueryRow(countQuery, args...).Scan(&total); err != nil {
		return nil, 0, err
	}

	if filter.PageSize <= 0 {
		filter.PageSize = 20
	}
	if filter.Page <= 0 {
		filter.Page = 1
	}
	offset := (filter.Page - 1) * filter.PageSize

	query := fmt.Sprintf(`
		SELECT id, nickname, email, description, portal_url, status, admin_notes, created_at, updated_at
		FROM applications %s
		ORDER BY created_at DESC
		LIMIT ? OFFSET ?
	`, whereClause)

	args = append(args, filter.PageSize, offset)
	rows, err := r.db.Query(query, args...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()

	var applications []model.ApplicationAdmin
	for rows.Next() {
		var app model.ApplicationAdmin
		var description, portalURL, adminNotes sql.NullString

		err := rows.Scan(
			&app.ID, &app.Nickname, &app.Email, &description, &portalURL,
			&app.Status, &adminNotes, &app.CreatedAt, &app.UpdatedAt,
		)
		if err != nil {
			return nil, 0, err
		}

		app.Description = description.String
		app.PortalURL = portalURL.String
		app.AdminNotes = adminNotes.String
		applications = append(applications, app)
	}

	return applications, total, nil
}

func (r *ApplicationRepository) UpdateStatus(id uint, status string, notes string) error {
	query := `UPDATE applications SET status = ?, admin_notes = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, status, notes, time.Now(), id)
	return err
}

func (r *ApplicationRepository) GetStats() (*model.ApplicationStats, error) {
	stats := &model.ApplicationStats{}

	queries := map[string]*int{
		"SELECT COUNT(*) FROM applications":                           &stats.Total,
		"SELECT COUNT(*) FROM applications WHERE status = 'pending'":  &stats.Pending,
		"SELECT COUNT(*) FROM applications WHERE status = 'approved'": &stats.Approved,
		"SELECT COUNT(*) FROM applications WHERE status = 'rejected'": &stats.Rejected,
	}

	for query, dest := range queries {
		if err := r.db.QueryRow(query).Scan(dest); err != nil {
			return nil, err
		}
	}

	return stats, nil
}

func (r *ApplicationRepository) ExportAll() ([]model.ApplicationAdmin, error) {
	query := `
		SELECT id, nickname, email, description, portal_url, status, admin_notes, created_at, updated_at
		FROM applications
		ORDER BY created_at DESC
	`

	rows, err := r.db.Query(query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var applications []model.ApplicationAdmin
	for rows.Next() {
		var app model.ApplicationAdmin
		var description, portalURL, adminNotes sql.NullString

		err := rows.Scan(
			&app.ID, &app.Nickname, &app.Email, &description, &portalURL,
			&app.Status, &adminNotes, &app.CreatedAt, &app.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}

		app.Description = description.String
		app.PortalURL = portalURL.String
		app.AdminNotes = adminNotes.String
		applications = append(applications, app)
	}

	return applications, nil
}
