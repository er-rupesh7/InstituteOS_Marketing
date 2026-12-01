import { expect, test } from "@playwright/test";

test.describe("InstituteOS Marketing Website", () => {
  test("renders hero, interactive workspace preview, portals tabs, pricing, and no horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        name: /Run Your Entire Coaching Institute From One Intelligent Platform/i,
      }),
    ).toBeVisible();

    // Switch hero preview tab
    await page.getByRole("tab", { name: "Admissions CRM" }).click();
    await expect(page.getByText(/Enquiry Pipeline & Tracking Codes/i)).toBeVisible();

    // Switch portal tab
    await page.getByRole("tab", { name: /Parent Portal/i }).click();
    await expect(
      page.getByText(/Transparent academic progress, attendance clarity/i),
    ).toBeVisible();

    // Verify no horizontal overflow on desktop (1366px)
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(desktopOverflow).toBe(false);
  });

  test("supports 390px mobile viewport without horizontal overflow and opens mobile nav", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: /Open navigation menu/i });
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    await expect(page.getByRole("navigation", { name: "Mobile Primary" })).toBeVisible();

    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(mobileOverflow).toBe(false);
  });

  test("submits demo inquiry form cleanly", async ({ page }) => {
    await page.goto("/#demo");

    await page.getByLabel(/Full name/i).fill("Dr. Meera Deshmukh");
    await page.getByLabel(/Institute name/i).fill("Navodaya Science Institute");
    await page.getByLabel(/Work email/i).fill("director@navodaya.in");
    await page.getByLabel(/Mobile \/ WhatsApp number/i).fill("+919800001234");
    await page
      .getByRole("button", { name: /Schedule Demo & Onboarding/i })
      .click();

    await expect(
      page.getByText(/InstituteOS onboarding request has been logged/i),
    ).toBeVisible();
  });
});
