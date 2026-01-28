#!/usr/bin/env bash
set -e

# Simple helper script to run the AFH Consultant Curriculum on localhost:3005

echo "[1/3] Installing dependencies (if needed)..."
npm install

echo "[2/3] Starting Next.js dev server on http://localhost:3005 ..."
echo "[3/3] Press Ctrl+C in this window to stop the server."

npm run dev
