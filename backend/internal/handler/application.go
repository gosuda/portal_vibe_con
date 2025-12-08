package handler

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/go-chi/chi/v5"
	"github.com/gosuda/portal-vibecon/internal/model"
	"github.com/gosuda/portal-vibecon/internal/service"
)

type ApplicationHandler struct {
	svc *service.ApplicationService
}

func NewApplicationHandler(svc *service.ApplicationService) *ApplicationHandler {
	return &ApplicationHandler{svc: svc}
}

func (h *ApplicationHandler) Create(w http.ResponseWriter, r *http.Request) {
	var input model.ApplicationInput
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		respondError(w, http.StatusBadRequest, "Invalid request body")
		return
	}

	app, err := h.svc.CreateApplication(&input)
	if err != nil {
		switch err {
		case service.ErrEmailExists:
			respondError(w, http.StatusConflict, "Email already registered")
		default:
			respondError(w, http.StatusBadRequest, err.Error())
		}
		return
	}

	respondJSON(w, http.StatusCreated, app)
}

func (h *ApplicationHandler) List(w http.ResponseWriter, r *http.Request) {
	filter := &model.ApplicationFilter{
		ParticipationType: r.URL.Query().Get("type"),
		Role:              r.URL.Query().Get("role"),
		Search:            r.URL.Query().Get("search"),
		Page:              parseIntOrDefault(r.URL.Query().Get("page"), 1),
		PageSize:          parseIntOrDefault(r.URL.Query().Get("page_size"), 20),
	}

	result, err := h.svc.ListApplications(filter)
	if err != nil {
		respondError(w, http.StatusInternalServerError, "Failed to fetch applications")
		return
	}

	respondJSON(w, http.StatusOK, result)
}

func (h *ApplicationHandler) GetStats(w http.ResponseWriter, r *http.Request) {
	stats, err := h.svc.GetStats()
	if err != nil {
		respondError(w, http.StatusInternalServerError, "Failed to fetch stats")
		return
	}

	respondJSON(w, http.StatusOK, stats)
}

func (h *ApplicationHandler) AdminList(w http.ResponseWriter, r *http.Request) {
	filter := &model.ApplicationFilter{
		ParticipationType: r.URL.Query().Get("type"),
		Role:              r.URL.Query().Get("role"),
		Status:            r.URL.Query().Get("status"),
		Search:            r.URL.Query().Get("search"),
		Page:              parseIntOrDefault(r.URL.Query().Get("page"), 1),
		PageSize:          parseIntOrDefault(r.URL.Query().Get("page_size"), 20),
	}

	result, err := h.svc.ListAllApplications(filter)
	if err != nil {
		respondError(w, http.StatusInternalServerError, "Failed to fetch applications")
		return
	}

	respondJSON(w, http.StatusOK, result)
}

func (h *ApplicationHandler) AdminGet(w http.ResponseWriter, r *http.Request) {
	idStr := chi.URLParam(r, "id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		respondError(w, http.StatusBadRequest, "Invalid ID")
		return
	}

	app, err := h.svc.GetApplication(uint(id))
	if err != nil {
		respondError(w, http.StatusNotFound, "Application not found")
		return
	}

	respondJSON(w, http.StatusOK, app)
}

func (h *ApplicationHandler) AdminUpdateStatus(w http.ResponseWriter, r *http.Request) {
	idStr := chi.URLParam(r, "id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		respondError(w, http.StatusBadRequest, "Invalid ID")
		return
	}

	var input struct {
		Status string `json:"status"`
		Notes  string `json:"notes"`
	}
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		respondError(w, http.StatusBadRequest, "Invalid request body")
		return
	}

	if err := h.svc.UpdateStatus(uint(id), input.Status, input.Notes); err != nil {
		switch err {
		case service.ErrApplicationNotFound:
			respondError(w, http.StatusNotFound, "Application not found")
		case service.ErrInvalidStatus:
			respondError(w, http.StatusBadRequest, "Invalid status")
		default:
			respondError(w, http.StatusInternalServerError, "Failed to update status")
		}
		return
	}

	respondJSON(w, http.StatusOK, map[string]string{"message": "Status updated successfully"})
}

func (h *ApplicationHandler) AdminExport(w http.ResponseWriter, r *http.Request) {
	applications, err := h.svc.ExportApplications()
	if err != nil {
		respondError(w, http.StatusInternalServerError, "Failed to export applications")
		return
	}

	w.Header().Set("Content-Type", "text/csv")
	w.Header().Set("Content-Disposition", "attachment; filename=applications.csv")

	w.Write([]byte("ID,Name,Email,Phone,Organization,Role,ParticipationType,TeamName,TeamSize,LookingForTeam,SkillLevel,TechStack,UsedPortal,GithubURL,Source,TshirtSize,Dietary,Status,AdminNotes,CreatedAt\n"))

	for _, app := range applications {
		techStack, _ := json.Marshal(app.TechStack)
		line := strconv.FormatUint(uint64(app.ID), 10) + "," +
			escapeCSV(app.Name) + "," +
			escapeCSV(app.Email) + "," +
			escapeCSV(app.Phone) + "," +
			escapeCSV(app.Organization) + "," +
			escapeCSV(app.Role) + "," +
			escapeCSV(app.ParticipationType) + "," +
			escapeCSV(app.TeamName) + "," +
			strconv.Itoa(app.TeamSize) + "," +
			strconv.FormatBool(app.LookingForTeam) + "," +
			escapeCSV(app.SkillLevel) + "," +
			escapeCSV(string(techStack)) + "," +
			strconv.FormatBool(app.UsedPortal) + "," +
			escapeCSV(app.GithubURL) + "," +
			escapeCSV(app.Source) + "," +
			escapeCSV(app.TshirtSize) + "," +
			escapeCSV(app.Dietary) + "," +
			escapeCSV(app.Status) + "," +
			escapeCSV(app.AdminNotes) + "," +
			app.CreatedAt.Format("2006-01-02 15:04:05") + "\n"
		w.Write([]byte(line))
	}
}

func respondJSON(w http.ResponseWriter, status int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

func respondError(w http.ResponseWriter, status int, message string) {
	respondJSON(w, status, map[string]string{"error": message})
}

func parseIntOrDefault(s string, defaultVal int) int {
	if s == "" {
		return defaultVal
	}
	val, err := strconv.Atoi(s)
	if err != nil {
		return defaultVal
	}
	return val
}

func escapeCSV(s string) string {
	if s == "" {
		return ""
	}
	return "\"" + s + "\""
}
