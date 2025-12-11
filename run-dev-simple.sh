#!/bin/bash
# Simple wrapper that ensures we're in the right directory
# Source nvm if available
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

export NEXT_TELEMETRY_DISABLED=1
export PORT=${PORT:-3001}

# Use node from nvm or fallback to system node
NODE_BIN=$(which node 2>/dev/null || command -v node)

$NODE_BIN "$(pwd)/node_modules/next/dist/bin/next" dev -p $PORT

