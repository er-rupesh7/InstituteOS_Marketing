import { expect, test } from "@playwright/test";

test.describe("InstituteOS Marketing Website", () => {
  test("renders connected product vision, all four portals, workflow story, and zero jargon", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        name: /Your Entire Institute\. Every Person\. One Connected Platform\./i,
      }),
    ).toBeVisible();

    const visibleText = await page.locator("main").innerText();
    expect(visibleText).not.toMatch(
      /\b(PostgreSQL|RLS|RBAC|question_answer_keys|audit_logs|multi-tenant)\b/i,
    );

    // Switch across all 4 portal tabs
    await page.getByRole("tab", { name: /Parent Portal/i }).click();
    await expect(page.getByText(/This Week's Attendance/i)).toBeVisible();

    await page.getByRole("tab", { name: /Student Portal/i }).click();
    await expect(page.getByText(/Upcoming Online Exam/i)).toBeVisible();

    await page.getByRole("tab", { name: /Teacher Portal/i }).click();
    await expect(page.getByText(/Quick Batch Attendance/i)).toBeVisible();

    // Check workflow timeline
    await page.getByText(/Student takes an online test/i).click();
    await expect(
      page.getByRole("heading", { name: /Student takes an online test/i }),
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
    await page.getByLabel(/Coaching Institute Name/i).fill("Navodaya Academy");

    await page.getByRole("button", { name: "हिन्दी" }).click();

    await expect(
      page.getByRole("heading", {
        name: /आपका पूरा इंस्टीट्यूट। हर व्यक्ति। एक ही प्लेटफॉर्म।/i,
      }),
    ).toBeVisible();

    await expect(page.getByLabel(/आपका पूरा नाम/i)).toHaveValue(
      "Dr. Meera Deshmukh",
    );
    await expect(page.getByLabel(/कोचिंग इंस्टीट्यूट का नाम/i)).toHaveValue(
      "Navodaya Academy",
    );

    await page.getByRole("button", { name: "English" }).click();
    await expect(
      page.getByRole("heading", {
        name: /Your Entire Institute\. Every Person\. One Connected Platform\./i,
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
        name: /आपका पूरा इंस्टीट्यूट। हर व्यक्ति। एक ही प्लेटफॉर्म।/i,
      }),
    ).toBeVisible();

    const menuButton = page.getByRole("button", { name: /मेनू खोलें/i });
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    await expect(page.getByRole("navigation", { name: "Mobile Primary" })).toBeVisible();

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
      .getByLabel(/Coaching Institute Name/i)
      .fill("Navodaya Science Institute");
    await page.getByLabel(/Email Address/i).fill("director@navodaya.in");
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
