"use strict";

/**
 * Loads `.env.production` (and related Next env files) before `next start`,
 * matching dev behavior. Also clears empty shell vars so file values apply.
 */
const path = require("path");
const { spawn } = require("child_process");

const projectDir = path.resolve(__dirname, "..");
process.env.NODE_ENV = "production";

for (const key of ["BACKEND_URL"]) {
  if (process.env[key] === "") delete process.env[key];
}

const { loadEnvConfig } = require("@next/env");
loadEnvConfig(projectDir, false);

const nextBin = require.resolve("next/dist/bin/next", { paths: [projectDir] });
const extraArgs = process.argv.slice(2);

const child = spawn(process.execPath, [nextBin, "start", ...extraArgs], {
  cwd: projectDir,
  stdio: "inherit",
  env: process.env,
  windowsHide: true,
});

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code == null ? 1 : code);
});
