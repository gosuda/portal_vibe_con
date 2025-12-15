package main

import (
	"bytes"
	"encoding/json"
	"io/fs"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
	"github.com/joho/godotenv"

	"github.com/gosuda/portal-vibecon/internal/handler"
	mw "github.com/gosuda/portal-vibecon/internal/middleware"
	"github.com/gosuda/portal-vibecon/internal/model"
	"github.com/gosuda/portal-vibecon/internal/repository"
	"github.com/gosuda/portal-vibecon/internal/service"
)

func main() {
	godotenv.Load()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8081"
	}

	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		dbURL = "./data/vibecon.db"
	}

	if err := os.MkdirAll("./data", 0755); err != nil {
		log.Fatal("Failed to create data directory:", err)
	}

	db, err := repository.NewDatabase(dbURL)
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}
	defer db.Close()

	appRepo := repository.NewApplicationRepository(db)
	appService := service.NewApplicationService(appRepo)
	appHandler := handler.NewApplicationHandler(appService)

	r := chi.NewRouter()

	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)
	r.Use(middleware.RealIP)
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   []string{"*"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type", "X-Admin-Password"},
		ExposedHeaders:   []string{"Link"},
		AllowCredentials: true,
		MaxAge:           300,
	}))

	r.Route("/api", func(r chi.Router) {
		r.Route("/applications", func(r chi.Router) {
			r.Post("/", appHandler.Create)
			r.Put("/", appHandler.Update)
			r.Get("/", appHandler.List)
			r.Get("/stats", appHandler.GetStats)
		})

		r.Route("/admin", func(r chi.Router) {
			r.Use(mw.AdminAuth)
			r.Get("/applications", appHandler.AdminList)
			r.Get("/applications/{id}", appHandler.AdminGet)
			r.Patch("/applications/{id}", appHandler.AdminUpdateStatus)
			r.Get("/applications/export", appHandler.AdminExport)
		})
	})

	distPath := os.Getenv("DIST_PATH")
	if distPath == "" {
		distPath = "./dist"
	}

	r.Get("/*", spaHandler(distPath, appService))

	log.Printf("Server starting on http://localhost:%s", port)
	if err := http.ListenAndServe(":"+port, r); err != nil {
		log.Fatal("Server failed:", err)
	}
}

func spaHandler(distPath string, appService *service.ApplicationService) http.HandlerFunc {
	fileServer := http.FileServer(http.Dir(distPath))

	return func(w http.ResponseWriter, r *http.Request) {
		path := r.URL.Path

		// Handle /participants page with SSR data injection
		if path == "/participants" {
			serveWithSSRData(w, distPath, appService)
			return
		}

		if path != "/" && !strings.HasPrefix(path, "/assets") {
			filePath := distPath + path
			if _, err := os.Stat(filePath); os.IsNotExist(err) {
				http.ServeFile(w, r, distPath+"/index.html")
				return
			}
		}

		if strings.HasPrefix(path, "/assets") {
			if _, err := os.Stat(distPath + path); err != nil {
				if os.IsNotExist(err) {
					http.NotFound(w, r)
					return
				}
			}
		}

		fileServer.ServeHTTP(w, r)
	}
}

// SSR data structure for participants page
type SSRData struct {
	Participants *model.PaginatedResponse `json:"participants"`
	Stats        *model.ApplicationStats  `json:"stats"`
}

func serveWithSSRData(w http.ResponseWriter, distPath string, appService *service.ApplicationService) {
	// Read index.html
	htmlPath := distPath + "/index.html"
	htmlContent, err := os.ReadFile(htmlPath)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	// Fetch initial data
	filter := &model.ApplicationFilter{
		Page:     1,
		PageSize: 12,
	}
	participants, _ := appService.ListApplications(filter)
	stats, _ := appService.GetStats()

	ssrData := SSRData{
		Participants: participants,
		Stats:        stats,
	}

	// Serialize to JSON
	dataJSON, err := json.Marshal(ssrData)
	if err != nil {
		http.ServeFile(w, nil, htmlPath)
		return
	}

	// Inject SSR data script before </head>
	ssrScript := []byte(`<script>window.__SSR_DATA__ = ` + string(dataJSON) + `;</script>`)
	modifiedHTML := bytes.Replace(htmlContent, []byte("</head>"), append(ssrScript, []byte("</head>")...), 1)

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write(modifiedHTML)
}

var _ fs.FS
