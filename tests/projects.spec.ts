import { test, expect } from "@playwright/test";
import { projects } from "../src/data/projects";
for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test("Projects at " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/projects");
    await page.evaluate(() => document.fonts.ready);
    const rows = page.locator(".showcase");
    await expect(rows).toHaveCount(projects.length);
    for (const [i, project] of projects.entries()) {
      const row = rows.nth(i);
      await row.scrollIntoViewIfNeeded();
      await expect(row).toHaveCSS("opacity", "1");
      await expect(row.locator("h2")).toHaveText(project.title);
      const cover = await row.locator(".project-cover").boundingBox();
      const heading = await row.locator("h2").boundingBox();
      if (width < 768)
        expect(cover!.y + cover!.height).toBeLessThan(heading!.y);
      else expect(cover!.x > heading!.x).toBe(i % 2 === 0);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({
      path: "screens/projects-" + width + ".png",
      fullPage: true,
    });
    const checkWidth = async () =>
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    await checkWidth();
    if (!projects.length) return;
    const current = projects.at(-1)!;
    const link = rows.last().locator("a").first();
    await link.scrollIntoViewIfNeeded();
    await page.waitForTimeout(100);
    const y = await page.evaluate(() => scrollY);
    await link.click();
    await expect(page).toHaveURL("/projects/" + current.slug);
    await expect(page.locator("nav .active")).toHaveText("Projects");
    await expect(page.locator("h1")).toHaveText(current.title);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await checkWidth();
    await page.goBack();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(y);
    await page.goForward();
    await page.reload();
    await expect(page.locator("h1")).toHaveText(current.title);
    await page.waitForTimeout(800);
    await page.screenshot({
      path: "screens/details-" + width + ".png",
      fullPage: true,
    });
    await expect(page.locator(".project-gallery")).toHaveCount(
      current.screenshots.length ? 1 : 0,
    );
    if (projects.length > 1) {
      await page.getByText("Previous project").click();
      await expect(page.locator("h1")).toHaveText(projects.at(-2)!.title);
      await page.getByText("Next project").click();
    }
    await page.getByText("Back to Projects").click();
    await expect(page.locator(".project-index")).toBeVisible();
    expect(errors).toEqual([]);
  });
}
test("missing project and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/missing-demo-slug");
  await expect(page.locator("h1")).toHaveText("Project not found.");
  await page.getByText("Back to Projects").click();
  await expect(page.locator(".project-page")).toHaveCSS(
    "animation-name",
    "none",
  );
});
