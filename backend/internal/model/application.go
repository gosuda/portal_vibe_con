package model

import (
	"time"
)

type Application struct {
	ID          uint      `json:"id"`
	Nickname    string    `json:"nickname"`
	Email       string    `json:"email"`
	Description string    `json:"description"`
	PortalURL   string    `json:"portal_url"`
	Status      string    `json:"status"`
	AdminNotes  string    `json:"-"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"-"`
}

// ApplicationPublic - 공개용 (이메일 제외)
type ApplicationPublic struct {
	ID          uint   `json:"id"`
	Nickname    string `json:"nickname"`
	Description string `json:"description"`
	PortalURL   string `json:"portal_url"`
}

type ApplicationInput struct {
	Nickname    string `json:"nickname"`
	Email       string `json:"email"`
	Password    string `json:"password"`
	Description string `json:"description"`
	PortalURL   string `json:"portal_url"`
}

type ApplicationUpdateInput struct {
	Nickname    string `json:"nickname"`
	Email       string `json:"email"`
	Password    string `json:"password"`
	Description string `json:"description"`
	PortalURL   string `json:"portal_url"`
}

type ApplicationAdmin struct {
	Application
	AdminNotes string    `json:"admin_notes"`
	UpdatedAt  time.Time `json:"updated_at"`
}

type ApplicationFilter struct {
	Status   string
	Search   string
	Page     int
	PageSize int
}

type ApplicationStats struct {
	Total    int `json:"total"`
	Pending  int `json:"pending"`
	Approved int `json:"approved"`
	Rejected int `json:"rejected"`
}

type PaginatedResponse struct {
	Data       interface{} `json:"data"`
	Total      int         `json:"total"`
	Page       int         `json:"page"`
	PageSize   int         `json:"page_size"`
	TotalPages int         `json:"total_pages"`
}
