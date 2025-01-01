package main

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

func SortROMs(sourceDir, destDir string, mappings map[string]string, moveFiles bool) error {
	return filepath.WalkDir(sourceDir, func(path string, d os.DirEntry, err error) error {
		if err != nil {
			return fmt.Errorf("error accessing path %s: %w", path, err)
		}

		if d.IsDir() {
			return nil
		}

		ext := strings.ToLower(filepath.Ext(d.Name()))

		// Handle .zip files
		if ext == ".zip" {
			fmt.Printf("Processing .zip file: %s\n", path)
			return processZipFile(path, destDir, mappings)
		}

		// Handle regular ROM files
		console, found := mappings[ext]
		if !found {
			return nil
		}

		cleanedName := CleanFilename(strings.TrimSuffix(d.Name(), ext)) + ext
		consoleDir := filepath.Join(destDir, console)

		if _, err := os.Stat(consoleDir); os.IsNotExist(err) {
			if err := os.MkdirAll(consoleDir, os.ModePerm); err != nil {
				return fmt.Errorf("failed to create directory %s: %w", consoleDir, err)
			}
		}

		destPath := filepath.Join(consoleDir, cleanedName)
		if moveFiles {
			if err := os.Rename(path, destPath); err != nil {
				return fmt.Errorf("failed to move file %s to %s: %w", path, destPath, err)
			}
			fmt.Printf("Moved: %s -> %s\n", path, destPath)
		} else {
			if err := CopyFile(path, destPath); err != nil {
				return fmt.Errorf("failed to copy file %s to %s: %w", path, destPath, err)
			}
			fmt.Printf("Copied: %s -> %s\n", path, destPath)
		}

		return nil
	})
}