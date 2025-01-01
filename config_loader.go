package main

import (
	"encoding/json"
	"fmt"
	"io/ioutil"
)

func LoadConsoleMappings(filename string) (map[string]string, error) {
	data, err := ioutil.ReadFile(filename)
	if err != nil {
		return nil, fmt.Errorf("failed to read config file: %w", err)
	}
	var mappings map[string]string
	if err := json.Unmarshal(data, &mappings); err != nil {
		return nil, fmt.Errorf("failed to parse config file: %w", err)
	}
	return mappings, nil
}