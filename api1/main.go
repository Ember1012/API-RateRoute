package main

import (
	"log"
	"os"

	"github.com/Ember1012/API-RateRoute/internal/app"
	"github.com/Ember1012/API-RateRoute/internal/config"
)

func main() {
	if len(os.Args) > 1 && os.Args[1] == "version" {
		log.Println("API-RateRoute v0.1")
		return
	}

	cfg, err := config.Load()
	if err != nil {
		log.Fatal(err)
	}

	if err := app.Run(cfg); err != nil {
		log.Fatal(err)
	}
}
