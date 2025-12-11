#!/bin/bash
# Development server startup script - fixes WSL path issues
cd "$(dirname "$0")"
# Get absolute Linux path to avoid WSL UNC path issues
PROJECT_DIR=$(pwd -P)
export PWD="$PROJECT_DIR"
PORT=${PORT:-3001}
# Use absolute path to node and next
node "$PROJECT_DIR/node_modules/next/dist/bin/next" dev -p $PORT

