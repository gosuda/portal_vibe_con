package handler

import (
	"html/template"
	"net/http"
	"time"

	"github.com/gosuda/portal-vibecon/internal/service"
)

type SSRHandler struct {
	templates *template.Template
	svc       *service.ApplicationService
}

func NewSSRHandler(templatePath string, svc *service.ApplicationService) (*SSRHandler, error) {
	funcMap := template.FuncMap{
		"formatDate": func(t time.Time) string {
			return t.Format("2006년 1월 2일")
		},
		"json": func(v interface{}) template.JS {
			return template.JS("")
		},
	}

	tmpl, err := template.New("").Funcs(funcMap).ParseGlob(templatePath + "/*.html")
	if err != nil {
		return nil, err
	}

	return &SSRHandler{
		templates: tmpl,
		svc:       svc,
	}, nil
}

type PageData struct {
	Title       string
	Description string
	URL         string
	Data        interface{}
}

func (h *SSRHandler) Landing(w http.ResponseWriter, r *http.Request) {
	stats, _ := h.svc.GetStats()

	data := PageData{
		Title:       "Portal VibeCon 2025 - 서버리스 해커톤",
		Description: "서버 없이 앱을 만들고, 세상과 공유하세요. 바이브 코딩의 시작!",
		URL:         "https://vibecon.portal.dev",
		Data: map[string]interface{}{
			"stats":       stats,
			"targetDate":  "2025-12-14T00:00:00+09:00",
			"eventDate":   "2025년 12월 12-14일",
		},
	}

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	if err := h.templates.ExecuteTemplate(w, "landing.html", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}

func (h *SSRHandler) Schedule(w http.ResponseWriter, r *http.Request) {
	data := PageData{
		Title:       "일정 - Portal VibeCon 2025",
		Description: "Portal VibeCon 2025 해커톤 3일간의 일정을 확인하세요.",
		URL:         "https://vibecon.portal.dev/schedule",
	}

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	if err := h.templates.ExecuteTemplate(w, "schedule.html", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}

func (h *SSRHandler) Prizes(w http.ResponseWriter, r *http.Request) {
	data := PageData{
		Title:       "상품 & 심사 - Portal VibeCon 2025",
		Description: "Portal VibeCon 2025 해커톤 상품과 심사 기준을 확인하세요.",
		URL:         "https://vibecon.portal.dev/prizes",
	}

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	if err := h.templates.ExecuteTemplate(w, "prizes.html", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}

func (h *SSRHandler) FAQ(w http.ResponseWriter, r *http.Request) {
	data := PageData{
		Title:       "FAQ - Portal VibeCon 2025",
		Description: "Portal VibeCon 2025 해커톤에 대해 자주 묻는 질문들입니다.",
		URL:         "https://vibecon.portal.dev/faq",
	}

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	if err := h.templates.ExecuteTemplate(w, "faq.html", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}

func (h *SSRHandler) Participants(w http.ResponseWriter, r *http.Request) {
	stats, _ := h.svc.GetStats()

	data := PageData{
		Title:       "참가자 - Portal VibeCon 2025",
		Description: "Portal VibeCon 2025 해커톤 참가자를 확인하세요.",
		URL:         "https://vibecon.portal.dev/participants",
		Data: map[string]interface{}{
			"stats": stats,
		},
	}

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	if err := h.templates.ExecuteTemplate(w, "participants.html", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}

func (h *SSRHandler) Register(w http.ResponseWriter, r *http.Request) {
	data := PageData{
		Title:       "참가 신청 - Portal VibeCon 2025",
		Description: "Portal VibeCon 2025 해커톤에 참가 신청하세요.",
		URL:         "https://vibecon.portal.dev/register",
	}

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	if err := h.templates.ExecuteTemplate(w, "register.html", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}
