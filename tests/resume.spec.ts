import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

// Use an in-memory PDF of two test pages. Never write a placeholder to public/.
test.describe("Resume", () => {
  let pdf: Buffer;
  test.beforeAll(async ({ browser }) => {
    const fixture = await browser.newPage();
    await fixture.setContent(
      '<a href="https://example.org/">PDF link test</a><p style="break-before:page">Page two</p>',
    );
    pdf = await fixture.pdf({ format: "A4" });
    await fixture.close();
  });
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    test("PDF reader " + width, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      await page.setViewportSize({ width, height: 850 });
      await page.route("**/resume/*.pdf", (route) =>
        route.fulfill({ contentType: "application/pdf", body: pdf }),
      );
      await page.goto("/resume");
      await expect(page.locator("nav .active")).toHaveText("Resume");
      const button = (name: string) =>
        page.getByRole("button", { name, exact: true });
      const scroll = page.locator(".pdf-scroll");
      const canvas = scroll.locator("canvas");
      await expect(canvas).toBeVisible();
      await expect(scroll.locator(".textLayer")).toContainText("PDF link test");
      await expect(scroll.locator(".annotationLayer a")).toHaveAttribute(
        "href",
        "https://example.org/",
      );
      await expect(page.locator(".pdf-progress")).toHaveCount(0);
      await page.waitForTimeout(350);
      await expect(page.locator(".pdf-progress")).toHaveCount(0);
      const fit = (await canvas.boundingBox())!.width;
      expect(
        await scroll.evaluate((e) => e.scrollWidth - e.clientWidth),
      ).toBeLessThanOrEqual(1);
      await page.screenshot({
        path: "screens/resume-" + width + ".png",
        fullPage: true,
      });
      await expect(button("Previous page")).toBeDisabled();
      await button("Next page").click();
      await expect(scroll.locator(".textLayer")).toContainText("Page two");
      await expect(button("Next page")).toBeDisabled();
      await button("Previous page").click();
      await expect(scroll.locator(".textLayer")).toContainText("PDF link test");
      await button("Zoom in").click();
      await expect
        .poll(async () => (await canvas.boundingBox())?.width ?? 0)
        .toBeGreaterThan(fit);
      await expect
        .poll(() => scroll.evaluate((e) => e.scrollWidth > e.clientWidth))
        .toBe(true);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      await button("Zoom out").click();
      await button("Zoom out").click();
      await expect
        .poll(async () => (await canvas.boundingBox())?.width ?? Infinity)
        .toBeLessThan(fit);
      await button("Fit to width").click();
      await expect
        .poll(async () => (await canvas.boundingBox())?.width)
        .toBe(fit);
      await button("Expand viewer").click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(button("Expand viewer")).toBeFocused();
      await expect(
        page.getByRole("link", { name: "Open PDF in new tab" }),
      ).toHaveAttribute("target", "_blank");
      for (const name of ["Download Resume", "Download PDF"]) {
        const event = page.waitForEvent("download");
        await page.getByRole("link", { name, exact: true }).click();
        const download = await event;
        expect(download.suggestedFilename()).toBe("Umang_Hinsu_Resume.pdf");
        expect((await readFile(await download.path())).equals(pdf)).toBe(true);
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      expect(errors).toEqual([]);
    });
  }
  for (const mode of ["missing", "invalid", "html"]) {
    test(mode, async ({ page }) => {
      await page.route("**/resume/*.pdf", (route) =>
        route.fulfill({
          status: mode === "missing" ? 404 : 200,
          contentType: mode === "html" ? "text/html" : "application/pdf",
          body: "invalid",
        }),
      );
      await page.goto("/resume");
      await expect(page.getByRole("status")).toHaveText(
        mode === "invalid"
          ? "This PDF could not be opened."
          : "Resume is currently unavailable.",
      );
      await expect(
        page.getByRole("button", { name: "Download Resume" }),
      ).toBeDisabled();
      await expect(page.locator("canvas")).toHaveCount(0);
    });
  }
});
