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

func (r *ApplicationRepository) Create(input *model.ApplicationInput) (*model.Application, error) {
	techStack := model.StringSlice(input.TechStack)
	techStackJSON, err := techStack.Value()
	if err != nil {
		return nil, err
	}

	query := `
		INSERT INTO applications (
			name, email, phone, organization, role,
			participation_type, team_name, team_size, looking_for_team,
			skill_level, tech_stack, used_portal, github_url,
			source, tshirt_size, dietary, status, created_at, updated_at
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)
	`

	now := time.Now()
	result, err := r.db.Exec(query,
		input.Name, input.Email, input.Phone, input.Organization, input.Role,
		input.ParticipationType, input.TeamName, input.TeamSize, input.LookingForTeam,
		input.SkillLevel, techStackJSON, input.UsedPortal, input.GithubURL,
		input.Source, input.TshirtSize, input.Dietary, now, now,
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
		SELECT id, name, email, phone, organization, role,
			participation_type, team_name, team_size, looking_for_team,
			skill_level, tech_stack, used_portal, github_url,
			source, tshirt_size, dietary, status, admin_notes, created_at, updated_at
		FROM applications WHERE id = ?
	`

	var app model.Application
	var techStack string
	var adminNotes, teamName, githubURL, source, tshirtSize, dietary sql.NullString

	err := r.db.QueryRow(query, id).Scan(
		&app.ID, &app.Name, &app.Email, &app.Phone, &app.Organization, &app.Role,
		&app.ParticipationType, &teamName, &app.TeamSize, &app.LookingForTeam,
		&app.SkillLevel, &techStack, &app.UsedPortal, &githubURL,
		&source, &tshirtSize, &dietary, &app.Status, &adminNotes, &app.CreatedAt, &app.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}

	app.TeamName = teamName.String
	app.GithubURL = githubURL.String
	app.Source = source.String
	app.TshirtSize = tshirtSize.String
	app.Dietary = dietary.String
	app.AdminNotes = adminNotes.String
	app.TechStack.Scan([]byte(techStack))

	return &app, nil
}

func (r *ApplicationRepository) GetByEmail(email string) (*model.Application, error) {
	query := `
		SELECT id, name, email, phone, organization, role,
			participation_type, team_name, team_size, looking_for_team,
			skill_level, tech_stack, used_portal, github_url,
			source, tshirt_size, dietary, status, admin_notes, created_at, updated_at
		FROM applications WHERE email = ?
	`

	var app model.Application
	var techStack string
	var adminNotes, teamName, githubURL, source, tshirtSize, dietary sql.NullString

	err := r.db.QueryRow(query, email).Scan(
		&app.ID, &app.Name, &app.Email, &app.Phone, &app.Organization, &app.Role,
		&app.ParticipationType, &teamName, &app.TeamSize, &app.LookingForTeam,
		&app.SkillLevel, &techStack, &app.UsedPortal, &githubURL,
		&source, &tshirtSize, &dietary, &app.Status, &adminNotes, &app.CreatedAt, &app.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}

	app.TeamName = teamName.String
	app.GithubURL = githubURL.String
	app.Source = source.String
	app.TshirtSize = tshirtSize.String
	app.Dietary = dietary.String
	app.AdminNotes = adminNotes.String
	app.TechStack.Scan([]byte(techStack))

	return &app, nil
}

func (r *ApplicationRepository) List(filter *model.ApplicationFilter) ([]model.Application, int, error) {
	var conditions []string
	var args []interface{}

	if filter.ParticipationType != "" {
		conditions = append(conditions, "participation_type = ?")
		args = append(args, filter.ParticipationType)
	}
	if filter.Role != "" {
		conditions = append(conditions, "role = ?")
		args = append(args, filter.Role)
	}
	if filter.Status != "" {
		conditions = append(conditions, "status = ?")
		args = append(args, filter.Status)
	}
	if filter.Search != "" {
		conditions = append(conditions, "(name LIKE ? OR team_name LIKE ?)")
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
		SELECT id, name, email, organization, role,
			participation_type, team_name, team_size, looking_for_team,
			skill_level, tech_stack, used_portal, github_url, status, created_at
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

	var applications []model.Application
	for rows.Next() {
		var app model.Application
		var techStack string
		var teamName, githubURL sql.NullString

		err := rows.Scan(
			&app.ID, &app.Name, &app.Email, &app.Organization, &app.Role,
			&app.ParticipationType, &teamName, &app.TeamSize, &app.LookingForTeam,
			&app.SkillLevel, &techStack, &app.UsedPortal, &githubURL, &app.Status, &app.CreatedAt,
		)
		if err != nil {
			return nil, 0, err
		}

		app.TeamName = teamName.String
		app.GithubURL = githubURL.String
		app.TechStack.Scan([]byte(techStack))
		applications = append(applications, app)
	}

	return applications, total, nil
}

func (r *ApplicationRepository) ListAll(filter *model.ApplicationFilter) ([]model.ApplicationAdmin, int, error) {
	var conditions []string
	var args []interface{}

	if filter.ParticipationType != "" {
		conditions = append(conditions, "participation_type = ?")
		args = append(args, filter.ParticipationType)
	}
	if filter.Role != "" {
		conditions = append(conditions, "role = ?")
		args = append(args, filter.Role)
	}
	if filter.Status != "" {
		conditions = append(conditions, "status = ?")
		args = append(args, filter.Status)
	}
	if filter.Search != "" {
		conditions = append(conditions, "(name LIKE ? OR team_name LIKE ? OR email LIKE ?)")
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
		SELECT id, name, email, phone, organization, role,
			participation_type, team_name, team_size, looking_for_team,
			skill_level, tech_stack, used_portal, github_url,
			source, tshirt_size, dietary, status, admin_notes, created_at, updated_at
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
		var techStack string
		var teamName, githubURL, source, tshirtSize, dietary, adminNotes sql.NullString

		err := rows.Scan(
			&app.ID, &app.Name, &app.Email, &app.Phone, &app.Organization, &app.Role,
			&app.ParticipationType, &teamName, &app.TeamSize, &app.LookingForTeam,
			&app.SkillLevel, &techStack, &app.UsedPortal, &githubURL,
			&source, &tshirtSize, &dietary, &app.Status, &adminNotes, &app.CreatedAt, &app.UpdatedAt,
		)
		if err != nil {
			return nil, 0, err
		}

		app.TeamName = teamName.String
		app.GithubURL = githubURL.String
		app.Source = source.String
		app.TshirtSize = tshirtSize.String
		app.Dietary = dietary.String
		app.AdminNotes = adminNotes.String
		app.TechStack.Scan([]byte(techStack))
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
		"SELECT COUNT(*) FROM applications":                               &stats.Total,
		"SELECT COUNT(*) FROM applications WHERE participation_type = 'team'": &stats.Teams,
		"SELECT COUNT(*) FROM applications WHERE participation_type = 'solo'": &stats.Solo,
		"SELECT COUNT(*) FROM applications WHERE looking_for_team = 1":    &stats.LookingForTeam,
		"SELECT COUNT(*) FROM applications WHERE status = 'pending'":      &stats.Pending,
		"SELECT COUNT(*) FROM applications WHERE status = 'approved'":     &stats.Approved,
		"SELECT COUNT(*) FROM applications WHERE status = 'rejected'":     &stats.Rejected,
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
		SELECT id, name, email, phone, organization, role,
			participation_type, team_name, team_size, looking_for_team,
			skill_level, tech_stack, used_portal, github_url,
			source, tshirt_size, dietary, status, admin_notes, created_at, updated_at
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
		var techStack string
		var teamName, githubURL, source, tshirtSize, dietary, adminNotes sql.NullString

		err := rows.Scan(
			&app.ID, &app.Name, &app.Email, &app.Phone, &app.Organization, &app.Role,
			&app.ParticipationType, &teamName, &app.TeamSize, &app.LookingForTeam,
			&app.SkillLevel, &techStack, &app.UsedPortal, &githubURL,
			&source, &tshirtSize, &dietary, &app.Status, &adminNotes, &app.CreatedAt, &app.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}

		app.TeamName = teamName.String
		app.GithubURL = githubURL.String
		app.Source = source.String
		app.TshirtSize = tshirtSize.String
		app.Dietary = dietary.String
		app.AdminNotes = adminNotes.String
		app.TechStack.Scan([]byte(techStack))
		applications = append(applications, app)
	}

	return applications, nil
}
