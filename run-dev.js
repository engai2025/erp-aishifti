#!/usr/bin/env node
// Wrapper script to fix WSL path resolution issues
const { spawn, execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

// Get the absolute Linux path - use process.cwd() which should be correct
let projectDir = process.cwd();

// If we're in WSL and path is wrong, try to get the real path
if (projectDir.includes('\\') || projectDir.startsWith('C:\\')) {
  // Try to get the real Linux path using pwd
  try {
    projectDir = execSync('pwd', { encoding: 'utf8' }).trim();
  } catch (e) {
    // Fallback: use __dirname but convert if needed
    projectDir = __dirname.replace(/\\/g, '/');
    if (projectDir.startsWith('C:')) {
      // Convert Windows path to WSL path
      const wslPath = execSync(`wslpath -u "${projectDir}" 2>/dev/null || echo "${projectDir}"`, { encoding: 'utf8', shell: '/bin/bash' }).trim();
      projectDir = wslPath || projectDir;
    }
  }
}

// Ensure we have forward slashes
projectDir = projectDir.replace(/\\/g, '/');

const nextBin = path.join(projectDir, 'node_modules', 'next', 'dist', 'bin', 'next');

// Verify app directory exists
const appDir = path.join(projectDir, 'app');
if (!fs.existsSync(appDir)) {
  console.error('Error: app directory not found at:', appDir);
  console.error('Current working directory:', process.cwd());
  console.error('Project directory resolved to:', projectDir);
  process.exit(1);
}

// Get port from environment or default to 3001
const port = process.env.PORT || 3001;

// Set environment variables
const env = {
  ...process.env,
  NEXT_TELEMETRY_DISABLED: '1',
  PWD: projectDir,
};

console.log('Starting Next.js dev server...');
console.log('Project directory:', projectDir);
console.log('Port:', port);
console.log('App directory exists:', fs.existsSync(appDir));

// Use absolute path for node binary if available
const nodeBin = process.execPath;

// Spawn Next.js with proper working directory and environment
const nextProcess = spawn(nodeBin, [nextBin, 'dev', '-p', port.toString()], {
  cwd: projectDir,
  stdio: 'inherit',
  shell: false,
  env: env
});

nextProcess.on('error', (err) => {
  console.error('Failed to start Next.js:', err);
  process.exit(1);
});

nextProcess.on('exit', (code) => {
  process.exit(code || 0);
});

