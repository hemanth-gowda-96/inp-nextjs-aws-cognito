package main

import (
	"fmt"
	"log"
	"strings"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
)

func main() {
	app := fiber.New()

	// Enable CORS
	app.Use(cors.New())

	// Endpoint
	app.Get("/api/auth-services/v2/auth/get-userinfo", func(c *fiber.Ctx) error {
		authHeader := c.Get("Authorization")
		if authHeader == "" || !strings.HasPrefix(authHeader, "Bearer ") {
			return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
				"message": "Authorization header with Bearer token required",
			})
		}

		fmt.Println("Authorization header:", authHeader)

		// In a real application, you would validate the token here (e.g., JWT verification)
		// token := strings.TrimPrefix(authHeader, "Bearer ")

		return c.JSON(fiber.Map{
			"id":    "123",
			"email": "user@example.com",
			"name":  "John Doe",
			"role":  "admin",
		})
	})

	log.Fatal(app.Listen(":8080"))
}
