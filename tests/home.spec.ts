import { test, expect } from "@playwright/test";
for (const width of [1920, 1440, 820, 390, 320]) {
  test("portfolio " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.setViewportSize({ width, height: 950 });
    await page.goto("/");
    await page.waitForSelector(".avatar img");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("canvas")).toBeVisible();
    await page.waitForTimeout(1900);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page.locator(".photo").scrollIntoViewIfNeeded();
    await expect(page.locator(".photo").locator("..")).toHaveCSS(
      "opacity",
      "1",
    );
    await page.locator("#footer-mark").hover();
    await page.waitForTimeout(200);
    await page.screenshot({ path: "screens/footer-" + width + ".png" });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: "screens/" + width + ".png",
      fullPage: true,
    });
    const menu = page.getByRole("button", { name: "Open menu" });
    if (width < 768) {
      await menu.click();
      await page.keyboard.press("Escape");
      await expect(menu).toBeFocused();
    }
    for (const label of ["About", "Projects", "Resume"]) {
      if (width < 768) await menu.click();
      await page.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL("/" + label.toLowerCase());
      if (label === "About") {
        await expect(
          page.getByRole("heading", { name: "Who am I?" }),
        ).toBeVisible();
      } else if (label === "Projects") {
        await expect(
          page.getByRole("heading", { name: "Selected Projects." }),
        ).toBeVisible();
      } else
        await expect(
          page.getByRole("heading", { name: "Resume." }),
        ).toBeVisible();
    }
    await page.goBack();
    await expect(page).toHaveURL("/projects");
    await page.goForward();
    await expect(page).toHaveURL("/resume");
    await page.locator("header a").first().click();
    await expect(page).toHaveURL("/");
    expect(errors).toEqual([]);
  });
}
for (const mode of ["reduce", "no-gl"]) {
  test(mode, async ({ page }) => {
    if (mode === "reduce") await page.emulateMedia({ reducedMotion: "reduce" });
    else
      await page.addInitScript(() => {
        HTMLCanvasElement.prototype.getContext = () => null;
      });
    await page.goto("/");
    await expect(page.locator(".avatar img")).toBeVisible();
    await expect(page.locator("h2")).toBeVisible();
    await page.waitForTimeout(1200);
    await expect(page.locator("canvas")).toHaveCount(0);
  });
}
