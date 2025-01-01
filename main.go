package main

import (
	"flag"
	"fmt"
	"os"
)

func main() {
	configFile := flag.String("config", "systems.json", "Path to the systems configuration file")
	moveFlag := flag.Bool("move", false, "Move files instead of copying")
	flag.Parse()

	if len(flag.Args()) != 2 {
		fmt.Println("Usage: go run main.go <source_dir> <destination_dir>")
		os.Exit(1)
	}

	sourceDir := flag.Args()[0]
	destDir := flag.Args()[1]

	// Load configuration
	mappings, err := LoadConsoleMappings(*configFile)
	if err != nil {
		fmt.Printf("Error loading configuration: %v\n", err)
		os.Exit(1)
	}

	// Sort ROMs
	if err := SortROMs(sourceDir, destDir, mappings, *moveFlag); err != nil {
		fmt.Printf("Error sorting ROMs: %v\n", err)
		os.Exit(1)
	}

	fmt.Println("ROM sorting completed successfully!")
}