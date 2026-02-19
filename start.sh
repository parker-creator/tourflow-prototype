#!/bin/bash
# Start TourFlow server
# Requires AIRTABLE_API_KEY env var

cd "$(dirname "$0")/app"

if [ -z "$AIRTABLE_API_KEY" ]; then
  echo "Error: AIRTABLE_API_KEY environment variable required"
  exit 1
fi

echo "Starting TourFlow..."
exec node server.js
