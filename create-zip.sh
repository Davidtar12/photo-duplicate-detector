#!/bin/bash

# Script to create a zip file of the Photo Duplicate Checker codebase
# Excludes node_modules, build artifacts, and other unnecessary files

OUTPUT_FILE="photo-duplicate-checker-codebase.zip"

echo "Creating codebase archive..."

# Create zip file excluding unnecessary directories and files
zip -r "$OUTPUT_FILE" \
  src/ \
  index.html \
  package.json \
  package-lock.json \
  tsconfig.json \
  tailwind.config.js \
  vite.config.ts \
  components.json \
  theme.json \
  PRD.md \
  CODEBASE_OVERVIEW.md \
  README.md \
  -x "*.git*" \
  -x "*node_modules*" \
  -x "*dist*" \
  -x "*build*" \
  -x "*.cache*" \
  -x "*pids*" \
  -x "*packages*" \
  -x "*.devcontainer*"

if [ $? -eq 0 ]; then
  echo "✓ Successfully created $OUTPUT_FILE"
  ls -lh "$OUTPUT_FILE"
else
  echo "✗ Error creating zip file"
  exit 1
fi
