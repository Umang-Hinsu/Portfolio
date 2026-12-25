import { test, expect } from "@playwright/test";
for (const width of [320, 375, 390, 768, 1024, 1440]) {
  test("About at " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/about");
    await expect(page.locator("nav .active")).toHaveText("About");
    await expect(page.locator(".skills li")).toHaveCount(20);
    await page.evaluate(() => document.fonts.ready);
    const orbit = page.locator(".orbit");
    await orbit.scrollIntoViewIfNeeded();
    const pause = page.getByRole("button", { name: "Pause orbit" });
    await expect(pause).toBeVisible();
    await expect(pause).toHaveCSS("width", "48px");
    await expect(pause).toHaveCSS("height", "48px");
    await pause.hover();
    await expect(orbit.locator(".orbit-tip")).toHaveCSS("opacity", "1");
    await page.mouse.move(0, 0);
    const colors = await page
      .locator(".skill-row svg")
      .evaluateAll(
        (nodes) =>
          new Set(nodes.map((node) => getComputedStyle(node).color)).size,
      );
    expect(colors).toBeGreaterThan(10);
    const icon = orbit.getByRole("button", { name: "React.js" });
    const pos = () => icon.evaluate((el) => el.style.transform);
    await expect.poll(pos).not.toBe("");
    const start = await pos();
    await expect.poll(pos).not.toBe(start);
    await icon.focus();
    await expect(orbit.locator(".orbit-name")).toHaveText("React.js");
    await page.keyboard.press("Escape");
    await pause.click();
    await expect(
      page.getByRole("button", { name: "Play orbit" }),
    ).toBeVisible();
    await expect(orbit.locator(".orbit-tip")).toHaveText("Play orbit");
    const frozen = await pos();
    await page.waitForTimeout(150);
    expect(await pos()).toBe(frozen);
    await page.keyboard.press("Space");
    await expect.poll(pos).not.toBe(frozen);
    await pause.click();
    await icon.hover();
    await expect(orbit.locator(".orbit-name")).toHaveText("React.js");
    await page.mouse.move(0, 0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await orbit.screenshot({ path: "screens/orbit-" + width + ".png" });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: "screens/about-" + width + ".png",
      fullPage: true,
    });
    expect(errors).toEqual([]);
  });
}
for (const mode of ["reduce", "no-gl"]) {
  test("About fallback " + mode, async ({ page }) => {
    if (mode === "reduce") await page.emulateMedia({ reducedMotion: "reduce" });
    else
      await page.addInitScript(() =>
        Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
          value: () => null,
        }),
      );
    await page.goto("/about");
    await page.locator(".orbit").scrollIntoViewIfNeeded();
    await expect(page.locator(".static-rings")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    await page.getByRole("button", { name: "PostgreSQL" }).focus();
    await expect(page.locator(".orbit-name")).toHaveText("PostgreSQL");
  });
}
