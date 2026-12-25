import { defineConfig } from "@playwright/test";
export default defineConfig({
  globalSetup: "./tests/server.ts",
  use: {
    baseURL: "http://127.0.0.1:5186",
    channel: "msedge",
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
});
