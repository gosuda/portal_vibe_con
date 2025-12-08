package service

import (
	"errors"
	"net/mail"
	"strings"

	"github.com/gosuda/portal-vibecon/internal/model"
	"github.com/gosuda/portal-vibecon/internal/repository"
)

var (
	ErrInvalidInput     = errors.New("invalid input")
	ErrEmailExists      = errors.New("email already registered")
	ErrApplicationNotFound = errors.New("application not found")
	ErrInvalidStatus    = errors.New("invalid status")
)

type ApplicationService struct {
	repo *repository.ApplicationRepository
}

func NewApplicationService(repo *repository.ApplicationRepository) *ApplicationService {
	return &ApplicationService{repo: repo}
}

func (s *ApplicationService) CreateApplication(input *model.ApplicationInput) (*model.Application, error) {
	if err := s.validateInput(input); err != nil {
		return nil, err
	}

	existing, _ := s.repo.GetByEmail(input.Email)
	if existing != nil {
		return nil, ErrEmailExists
	}

	return s.repo.Create(input)
}

func (s *ApplicationService) validateInput(input *model.ApplicationInput) error {
	if strings.TrimSpace(input.Name) == "" {
		return errors.New("name is required")
	}
	if strings.TrimSpace(input.Email) == "" {
		return errors.New("email is required")
	}
	if _, err := mail.ParseAddress(input.Email); err != nil {
		return errors.New("invalid email format")
	}
	if strings.TrimSpace(input.Phone) == "" {
		return errors.New("phone is required")
	}
	if strings.TrimSpace(input.Role) == "" {
		return errors.New("role is required")
	}

	validRoles := map[string]bool{"developer": true, "designer": true, "pm": true, "other": true}
	if !validRoles[input.Role] {
		return errors.New("invalid role")
	}

	validTypes := map[string]bool{"solo": true, "team": true}
	if !validTypes[input.ParticipationType] {
		return errors.New("invalid participation type")
	}

	validLevels := map[string]bool{"beginner": true, "intermediate": true, "advanced": true}
	if !validLevels[input.SkillLevel] {
		return errors.New("invalid skill level")
	}

	if !input.AgreeTerms {
		return errors.New("must agree to terms")
	}

	return nil
}

func (s *ApplicationService) GetApplication(id uint) (*model.Application, error) {
	app, err := s.repo.GetByID(id)
	if err != nil {
		return nil, ErrApplicationNotFound
	}
	return app, nil
}

func (s *ApplicationService) ListApplications(filter *model.ApplicationFilter) (*model.PaginatedResponse, error) {
	applications, total, err := s.repo.List(filter)
	if err != nil {
		return nil, err
	}

	totalPages := (total + filter.PageSize - 1) / filter.PageSize

	return &model.PaginatedResponse{
		Data:       applications,
		Total:      total,
		Page:       filter.Page,
		PageSize:   filter.PageSize,
		TotalPages: totalPages,
	}, nil
}

func (s *ApplicationService) ListAllApplications(filter *model.ApplicationFilter) (*model.PaginatedResponse, error) {
	applications, total, err := s.repo.ListAll(filter)
	if err != nil {
		return nil, err
	}

	totalPages := (total + filter.PageSize - 1) / filter.PageSize

	return &model.PaginatedResponse{
		Data:       applications,
		Total:      total,
		Page:       filter.Page,
		PageSize:   filter.PageSize,
		TotalPages: totalPages,
	}, nil
}

func (s *ApplicationService) UpdateStatus(id uint, status string, notes string) error {
	validStatuses := map[string]bool{"pending": true, "approved": true, "rejected": true}
	if !validStatuses[status] {
		return ErrInvalidStatus
	}

	_, err := s.repo.GetByID(id)
	if err != nil {
		return ErrApplicationNotFound
	}

	return s.repo.UpdateStatus(id, status, notes)
}

func (s *ApplicationService) GetStats() (*model.ApplicationStats, error) {
	return s.repo.GetStats()
}

func (s *ApplicationService) ExportApplications() ([]model.ApplicationAdmin, error) {
	return s.repo.ExportAll()
}
