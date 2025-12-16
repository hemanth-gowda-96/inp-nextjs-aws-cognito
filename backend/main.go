package main

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
)

func main() {
	app := fiber.New()

	// Enable CORS
	app.Use(cors.New())

	// Endpoint
	app.Get("/api/auth-services/v2/auth/get-userinfo", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"id":    "123",
			"email": "user@example.com",
			"name":  "John Doe",
			"role":  "admin",
		})
	})

	log.Fatal(app.Listen(":8080"))
}
