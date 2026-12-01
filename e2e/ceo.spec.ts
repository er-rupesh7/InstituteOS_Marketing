import { expect, test } from "@playwright/test";

test.describe("CEO Auth Gate & Director Password Setup", () => {
  test("protects /ceo and /api/ceo/overview when unauthenticated without leaking secrets", async ({
    page,
    request,
  }) => {
    await page.goto("/ceo");

    await expect(page.getByText(/Private CEO Gate/i)).toBeVisible();

    const html = await page.content();
    expect(html).not.toContain("eyJhbGci");
    if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
      expect(html).not.toContain(process.env.SUPABASE_SERVICE_ROLE_KEY);
    }
    if (process.env.CEO_BOOTSTRAP_PASSWORD) {
      expect(html).not.toContain(process.env.CEO_BOOTSTRAP_PASSWORD);
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);

    const apiRes = await request.get("/api/ceo/overview");
    expect([401, 403, 503]).toContain(apiRes.status());
  });

  test("renders director password setup page on mobile viewport cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/auth/set-password");

    await expect(
      page.getByRole("heading", { name: /Set Your Director Password/i }),
    ).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
  });
});
