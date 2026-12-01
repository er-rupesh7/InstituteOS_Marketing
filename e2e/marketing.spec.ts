import { expect, test } from "@playwright/test";

test.describe("InstituteOS Marketing Website", () => {
  test("renders Director-first hero, interactive product sections, 9-step workflow, and zero jargon", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        name: /Your Entire Institute\. Under One Control\./i,
      }),
    ).toBeVisible();

    const visibleText = await page.locator("main").innerText();
    expect(visibleText).not.toMatch(
      /\b(PostgreSQL|RLS|RBAC|question_answer_keys|audit_logs|multi-tenant)\b/i,
    );

    // Ensure generic institute login CTA is absent from desktop header & footer while CEO link remains
    await expect(
      page.locator("header").getByRole("link", {
        name: /Institute Login|Login to Institute|इंस्टीट्यूट लॉगिन/i,
      }),
    ).toHaveCount(0);
    await expect(
      page.locator("footer").getByRole("link", {
        name: /Institute Login|Login to Institute|इंस्टीट्यूट लॉगिन/i,
      }),
    ).toHaveCount(0);
    await expect(
      page.locator("footer").getByRole("link", { name: /CEO Control Center/i }),
    ).toBeVisible();

    // Director Command tabs
    await page.getByRole("tab", { name: /Batch Attendance/i }).click();
    await expect(
      page.getByText(/Monitor daily batch attendance across branches/i),
    ).toBeVisible();

    // Connected 5-role pipeline
    await page.getByRole("tab", { name: /Management Team/i }).click();
    await expect(page.getByText(/Management & Counsellor Desk/i)).toBeVisible();

    // Parent & Student screen toggle
    await page.getByRole("tab", { name: /Student Portal View/i }).click();
    await expect(page.getByText(/Online Test Ready/i)).toBeVisible();

    // Check 9-step workflow timeline
    await page.getByRole("button", { name: /Online Test/i }).click();
    await expect(
      page.getByRole("heading", { name: "Online Test" }),
    ).toBeVisible();

    // Verify no horizontal overflow on desktop (1366px)
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(desktopOverflow).toBe(false);
  });

  test("switches cleanly between English and Hindi while preserving demo form data", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByLabel(/Your Full Name/i).fill("Dr. Meera Deshmukh");
    await page.getByLabel(/Institute \/ School Name/i).fill("Navodaya Academy");

    await page.getByRole("button", { name: "हिन्दी" }).click();

    await expect(
      page.getByRole("heading", {
        name: /आपका पूरा इंस्टीट्यूट। पूरी तरह आपके कंट्रोल में।/i,
      }),
    ).toBeVisible();

    await expect(page.getByLabel(/आपका पूरा नाम/i)).toHaveValue(
      "Dr. Meera Deshmukh",
    );
    await expect(page.getByLabel(/इंस्टीट्यूट \/ स्कूल का नाम/i)).toHaveValue(
      "Navodaya Academy",
    );

    await page.getByRole("button", { name: "English" }).click();
    await expect(
      page.getByRole("heading", {
        name: /Your Entire Institute\. Under One Control\./i,
      }),
    ).toBeVisible();
  });

  test("supports 390px mobile viewport in English and Hindi without horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await page.getByRole("button", { name: "हिन्दी" }).click();
    await expect(
      page.getByRole("heading", {
        name: /आपका पूरा इंस्टीट्यूट। पूरी तरह आपके कंट्रोल में।/i,
      }),
    ).toBeVisible();

    const menuButton = page.getByRole("button", { name: /मेनू खोलें/i });
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    await expect(
      page.getByRole("navigation", { name: "Mobile Primary" }),
    ).toBeVisible();
    await expect(
      page.locator("#mobile-primary-nav").getByRole("link", {
        name: /Institute Login|Login to Institute|इंस्टीट्यूट लॉगिन/i,
      }),
    ).toHaveCount(0);
    await expect(
      page.locator("#mobile-primary-nav").getByRole("link", {
        name: /फ्री डेमो बुक करें/i,
      }),
    ).toBeVisible();

    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(mobileOverflow).toBe(false);
  });

  test("submits demo inquiry form cleanly", async ({ page }) => {
    await page.route("**/api/marketing/demo", async (route) => {
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({
          success: true,
          data: { received: true, persisted: false },
        }),
      });
    });

    await page.goto("/#demo");

    await page.getByLabel(/Your Full Name/i).fill("Dr. Meera Deshmukh");
    await page
      .getByLabel(/Institute \/ School Name/i)
      .fill("Navodaya Science Institute");
    await page.getByLabel(/Work Email/i).fill("director@navodaya.in");
    await page.getByLabel(/Mobile \/ WhatsApp Number/i).fill("+919800001234");
    await page
      .locator("form")
      .getByRole("button", { name: /Schedule a Free Demo/i })
      .click();

    await expect(
      page.getByText(/Your demo request has been received/i),
    ).toBeVisible();
  });
});
