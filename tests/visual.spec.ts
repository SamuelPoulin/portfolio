import { expect, test } from "@playwright/test";

// One width inside each Tailwind breakpoint range: base, sm, md, lg, xl, 2xl.
for (const width of [375, 700, 900, 1100, 1400, 1600]) {
    test.describe(`${width}px`, () => {
        test.use({ viewport: { width, height: 900 } });

        test.beforeEach(async ({ page }) => {
            // The skills marquee is shuffled in the browser; this makes the order stable.
            await page.addInitScript(() => (Math.random = () => 0.5));
            await page.goto("/", { waitUntil: "networkidle" });
        });

        test("home", async ({ page }) => {
            await expect(page).toHaveScreenshot({ fullPage: true });
        });

        test("home dark", async ({ page }) => {
            await page.getByRole("button", { name: "Switch to dark mode" }).click();
            await expect(page).toHaveScreenshot({ fullPage: true });
        });

        test("home with bagel", async ({ page }) => {
            await page.getByRole("button", { name: "Montréal" }).click();
            await expect(page).toHaveScreenshot({
                fullPage: true,
                mask: [page.locator("canvas")],
            });
        });
    });
}
