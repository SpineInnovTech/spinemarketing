import { defineConfig } from "@playwright/test";
import { execFileSync } from "node:child_process";

export default defineConfig({
  timeout: 90000,
  testDir: "./tests",
  outputDir: "../../generated-artifacts/browser-tests",
  reporter: "list",
  use: {
    baseURL: "http://localhost:80",
    headless: true,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || execFileSync("which", ["chromium"], { encoding: "utf8" }).trim() },
  },
});
