package main

import (
	"fmt"
	"io"
	"os"
)

func CopyFile(src, dst string) error {
	sourceFile, err := os.Open(src)
	if err != nil {
		return fmt.Errorf("failed to open source file: %w", err)
	}
	defer sourceFile.Close()

	destFile, err := os.Create(dst)
	if err != nil {
		return fmt.Errorf("failed to create destination file: %w", err)
	}
	defer destFile.Close()

	if _, err := io.Copy(destFile, sourceFile); err != nil {
		return fmt.Errorf("failed to copy data: %w", err)
	}

	sourceInfo, err := os.Stat(src)
	if err != nil {
		return fmt.Errorf("failed to get file info: %w", err)
	}
	return os.Chmod(destFile.Name(), sourceInfo.Mode())
}

// processZipFile processes a .zip file and extracts ROM files
func processZipFile(zipPath, destDir string, validExtensions map[string]string) error {
	zipReader, err := zip.OpenReader(zipPath)
	if err != nil {
		return fmt.Errorf("failed to open zip file: %w", err)
	}
	defer zipReader.Close()

	for _, file := range zipReader.File {
		ext := strings.ToLower(filepath.Ext(file.Name))
		console, found := validExtensions[ext]
		if !found {
			continue // Skip non-ROM files
		}

		// Create destination directory for the console
		consoleDir := filepath.Join(destDir, console)
		if _, err := os.Stat(consoleDir); os.IsNotExist(err) {
			if err := os.MkdirAll(consoleDir, os.ModePerm); err != nil {
				return fmt.Errorf("failed to create directory %s: %w", consoleDir, err)
			}
		}

		// Extract the file
		destPath := filepath.Join(consoleDir, filepath.Base(file.Name))
		if err := extractFile(file, destPath); err != nil {
			return fmt.Errorf("failed to extract file %s: %w", file.Name, err)
		}

		fmt.Printf("Extracted: %s -> %s\n", file.Name, destPath)
	}

	return nil
}

// extractFile extracts a single file from a .zip archive
func extractFile(file *zip.File, destPath string) error {
	srcFile, err := file.Open()
	if err != nil {
		return fmt.Errorf("failed to open file in zip: %w", err)
	}
	defer srcFile.Close()

	destFile, err := os.Create(destPath)
	if err != nil {
		return fmt.Errorf("failed to create destination file: %w", err)
	}
	defer destFile.Close()

	_, err = io.Copy(destFile, srcFile)
	return err
}