package model

import (
	"database/sql/driver"
	"encoding/json"
	"time"
)

type StringSlice []string

func (s StringSlice) Value() (driver.Value, error) {
	if s == nil {
		return "[]", nil
	}
	return json.Marshal(s)
}

func (s *StringSlice) Scan(value interface{}) error {
	if value == nil {
		*s = []string{}
		return nil
	}
	bytes, ok := value.([]byte)
	if !ok {
		str, ok := value.(string)
		if !ok {
			*s = []string{}
			return nil
		}
		bytes = []byte(str)
	}
	return json.Unmarshal(bytes, s)
}

type Application struct {
	ID                uint        `json:"id"`
	Name              string      `json:"name"`
	Email             string      `json:"email"`
	Phone             string      `json:"-"`
	Organization      string      `json:"organization"`
	Role              string      `json:"role"`
	ParticipationType string      `json:"participation_type"`
	TeamName          string      `json:"team_name,omitempty"`
	TeamSize          int         `json:"team_size,omitempty"`
	LookingForTeam    bool        `json:"looking_for_team"`
	SkillLevel        string      `json:"skill_level"`
	TechStack         StringSlice `json:"tech_stack"`
	UsedPortal        bool        `json:"used_portal"`
	GithubURL         string      `json:"github_url,omitempty"`
	Source            string      `json:"-"`
	TshirtSize        string      `json:"-"`
	Dietary           string      `json:"-"`
	Status            string      `json:"status"`
	AdminNotes        string      `json:"-"`
	CreatedAt         time.Time   `json:"created_at"`
	UpdatedAt         time.Time   `json:"-"`
}

type ApplicationInput struct {
	Name              string   `json:"name"`
	Email             string   `json:"email"`
	Phone             string   `json:"phone"`
	Organization      string   `json:"organization"`
	Role              string   `json:"role"`
	ParticipationType string   `json:"participation_type"`
	TeamName          string   `json:"team_name"`
	TeamSize          int      `json:"team_size"`
	LookingForTeam    bool     `json:"looking_for_team"`
	SkillLevel        string   `json:"skill_level"`
	TechStack         []string `json:"tech_stack"`
	UsedPortal        bool     `json:"used_portal"`
	GithubURL         string   `json:"github_url"`
	Source            string   `json:"source"`
	TshirtSize        string   `json:"tshirt_size"`
	Dietary           string   `json:"dietary"`
	AgreeTerms        bool     `json:"agree_terms"`
}

type ApplicationAdmin struct {
	Application
	Phone      string `json:"phone"`
	Source     string `json:"source"`
	TshirtSize string `json:"tshirt_size"`
	Dietary    string `json:"dietary"`
	AdminNotes string `json:"admin_notes"`
	UpdatedAt  time.Time `json:"updated_at"`
}

type ApplicationFilter struct {
	ParticipationType string
	Role              string
	Status            string
	Search            string
	Page              int
	PageSize          int
}

type ApplicationStats struct {
	Total         int `json:"total"`
	Teams         int `json:"teams"`
	Solo          int `json:"solo"`
	LookingForTeam int `json:"looking_for_team"`
	Pending       int `json:"pending"`
	Approved      int `json:"approved"`
	Rejected      int `json:"rejected"`
}

type PaginatedResponse struct {
	Data       interface{} `json:"data"`
	Total      int         `json:"total"`
	Page       int         `json:"page"`
	PageSize   int         `json:"page_size"`
	TotalPages int         `json:"total_pages"`
}
