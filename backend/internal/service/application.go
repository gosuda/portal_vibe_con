package service

import (
	"errors"
	"net/mail"
	"strings"

	"github.com/gosuda/portal-vibecon/internal/model"
	"github.com/gosuda/portal-vibecon/internal/repository"
	"golang.org/x/crypto/bcrypt"
)

var (
	ErrInvalidInput        = errors.New("invalid input")
	ErrEmailExists         = errors.New("email already registered")
	ErrNicknameExists      = errors.New("nickname already registered")
	ErrApplicationNotFound = errors.New("application not found")
	ErrInvalidStatus       = errors.New("invalid status")
	ErrInvalidPassword     = errors.New("invalid password")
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

	existingNickname, _ := s.repo.GetByNickname(input.Nickname)
	if existingNickname != nil {
		return nil, ErrNicknameExists
	}

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(input.Password), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}

	return s.repo.Create(input, string(hashedPassword))
}

func (s *ApplicationService) UpdateApplication(input *model.ApplicationUpdateInput) (*model.Application, error) {
	if err := s.validateUpdateInput(input); err != nil {
		return nil, err
	}

	existing, err := s.repo.GetByEmail(input.Email)
	if err != nil {
		return nil, ErrApplicationNotFound
	}

	storedPassword, err := s.repo.GetPasswordByEmail(input.Email)
	if err != nil {
		return nil, ErrApplicationNotFound
	}

	if err := bcrypt.CompareHashAndPassword([]byte(storedPassword), []byte(input.Password)); err != nil {
		return nil, ErrInvalidPassword
	}

	// 빈 값이면 기존 값 유지
	if strings.TrimSpace(input.Nickname) == "" {
		input.Nickname = existing.Nickname
	}
	if strings.TrimSpace(input.Description) == "" {
		input.Description = existing.Description
	}
	if strings.TrimSpace(input.PortalURL) == "" {
		input.PortalURL = existing.PortalURL
	}

	// 닉네임이 변경되었을 때만 중복 체크
	if input.Nickname != existing.Nickname {
		existingNickname, _ := s.repo.GetByNickname(input.Nickname)
		if existingNickname != nil {
			return nil, ErrNicknameExists
		}
	}

	return s.repo.Update(input.Email, input)
}

func (s *ApplicationService) validateInput(input *model.ApplicationInput) error {
	if strings.TrimSpace(input.Nickname) == "" {
		return errors.New("nickname is required")
	}
	if strings.TrimSpace(input.Email) == "" {
		return errors.New("email is required")
	}
	if _, err := mail.ParseAddress(input.Email); err != nil {
		return errors.New("invalid email format")
	}
	if strings.TrimSpace(input.Password) == "" {
		return errors.New("password is required")
	}
	if len(input.Password) < 4 {
		return errors.New("password must be at least 4 characters")
	}

	return nil
}

func (s *ApplicationService) validateUpdateInput(input *model.ApplicationUpdateInput) error {
	if strings.TrimSpace(input.Email) == "" {
		return errors.New("email is required")
	}
	if strings.TrimSpace(input.Password) == "" {
		return errors.New("password is required")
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
