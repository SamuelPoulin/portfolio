import { defineConfig } from "@playwright/test";

const port = 3100;
const url = `http://localhost:${port}`;

export default defineConfig({
    testDir: "tests",
    use: { baseURL: url },
    webServer: {
        command: "bunx nuxt dev --envName test",
        env: { PORT: String(port) },
        url,
        reuseExistingServer: true,
    },
});
