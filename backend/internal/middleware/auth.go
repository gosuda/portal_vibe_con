package middleware

import (
	"crypto/subtle"
	"net/http"
	"os"
)

func AdminAuth(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		adminPassword := os.Getenv("ADMIN_PASSWORD")
		if adminPassword == "" {
			adminPassword = "admin123"
		}

		password := r.Header.Get("X-Admin-Password")
		if password == "" {
			password = r.URL.Query().Get("admin_password")
		}

		if subtle.ConstantTimeCompare([]byte(password), []byte(adminPassword)) != 1 {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnauthorized)
			w.Write([]byte(`{"error": "Unauthorized"}`))
			return
		}

		next.ServeHTTP(w, r)
	})
}
