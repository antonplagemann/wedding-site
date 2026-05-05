#!/usr/bin/env bash
# =============================================================================
# Deploy Script — Example File
# =============================================================================
# Copy this file to deploy.sh and fill in your own values:
#
#   cp deploy.example.sh deploy.sh && chmod +x deploy.sh
#
# deploy.sh is listed in .gitignore and will never be committed.
# Run via:  pnpm dep   (builds first: pnpm bd)
# =============================================================================
set -euo pipefail

# ---------------------------------------------------------------------------
# Configuration — replace with your own values
# ---------------------------------------------------------------------------
REMOTE_USER="your-user"
REMOTE_HOST="your-server-ip-or-hostname"
REMOTE_SCRIPT="~/deploy-wedding.sh"   # Script on the remote server that restarts the app

# ---------------------------------------------------------------------------
# Deploy: pipe the compiled output directly to the server without committing
# ---------------------------------------------------------------------------
tar -czhf - .output | ssh "${REMOTE_USER}@${REMOTE_HOST}" "${REMOTE_SCRIPT}"
