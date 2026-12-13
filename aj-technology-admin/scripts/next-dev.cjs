"use strict";

/**
 * Loads `.env.development` (and related Next env files) before spawning `next dev`,
 * so `PORT` is set when the CLI parses options. Plain `next dev` reads PORT too late.
 */
const path = require("path");
const { spawn } = require("child_process");

const projectDir = path.resolve(__dirname, "..");
process.env.NODE_ENV = "development";

// Next's env loader skips keys already on `process.env`, even when the value is "".
// An empty shell/IDE `BACKEND_URL` would block `.env.development` from applying.
for (const key of ["BACKEND_URL"]) {
  if (process.env[key] === "") delete process.env[key];
}

const { loadEnvConfig } = require("@next/env");
loadEnvConfig(projectDir, true);

const nextBin = require.resolve("next/dist/bin/next", { paths: [projectDir] });
const extraArgs = process.argv.slice(2);

const child = spawn(process.execPath, [nextBin, "dev", ...extraArgs], {
  cwd: projectDir,
  stdio: "inherit",
  env: process.env,
  windowsHide: true,
});

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code == null ? 1 : code);
});
