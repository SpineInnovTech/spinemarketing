import { test, expect } from "@playwright/test";

test("corporate navigation, articles, contact draft, and mobile layout", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Your business context");
  await page.locator("h1").evaluate(async el => {
    await Promise.all(el.getAnimations({ subtree: true }).map(a => a.finished));
  });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "../../generated-artifacts/home-desktop.png" });
  await expect(page.getByRole("link", { name: "Explore SpineWorkspace" }).first()).toHaveAttribute("href", /spineworkspace\.com/);
  const company = page.getByRole("button", { name: "Company", exact: true });
  await company.hover();
  await expect(page.getByRole("link", { name: /Company overview/ }).first()).toBeVisible();
  await page.getByRole("link", { name: /Company overview/ }).first().click();
  await expect(page).toHaveURL(/\/company/);
  for (const route of ["/about", "/solutions/finance", "/platform/spine-fabric", "/insights", "/integration-services"]) {
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("body")).not.toContainText("Replit Agent is building");
  }
  await page.goto("/integration-services");
  await expect(page.locator("h1")).toContainText("Connect the applications your team already uses");
  await page.getByRole("link", { name: "Discuss an integration" }).first().click();
  await expect(page).toHaveURL(/\/contact\?topic=integration$/);
  await expect(page.locator("#lead-intent")).toHaveValue("integration");
  await page.goto("/insights");
  const article = page.locator('main a[href^="/insights/"]').first();
  await expect(article).toBeVisible();
  await article.click();
  await expect(page).toHaveURL(/\/insights\/[^/]+$/);
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("main")).toContainText(/.{80}/);
  await page.goto("/contact?intent=demo");
  await page.locator("#lead-name").fill("Migration Check");
  await page.locator("#lead-email").fill("migration-check@example.com");
  await page.locator("#lead-company").fill("Test Company");
  await page.locator("#lead-message").fill("Migration verification only");
  await page.getByRole("button", { name: "Prepare email", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("this website has not submitted it");
  await expect(page.getByRole("link", { name: "Open email draft" })).toHaveAttribute("href", /^mailto:/);
  await page.goto("/blog/migration-nonexistent-article");
  await expect(page.locator("h1")).toContainText(/not found|404|find/i);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await page.waitForTimeout(1200);
  await expect(page.locator("body")).toHaveJSProperty("scrollWidth", 390);
  await page.screenshot({ path: "../../generated-artifacts/home-mobile.png" });
  await page.goto("/integration-services");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("body")).toHaveJSProperty("scrollWidth", 390);
  const brokenImages = await page.locator("img").evaluateAll(images =>
    images.filter(img => img.complete && img.naturalWidth === 0).map(img => img.src));
  expect(brokenImages).toEqual([]);
  // React reports handled notFound() signals via the error boundary.
  expect(errors.filter(message => !message.includes("NEXT_NOT_FOUND"))).toEqual([]);
});
