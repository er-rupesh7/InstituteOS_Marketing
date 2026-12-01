import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { constantTimeMatch } from "@/lib/auth/ceo";
import { resetRateLimitForTests } from "@/lib/security/rate-limit";

const mockGetUser = vi.fn();
const mockSignInWithPassword = vi.fn();
const mockAdminFrom = vi.fn();
const mockCreateUser = vi.fn();
const mockDeleteUser = vi.fn();

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: vi.fn(async () => ({
    auth: {
      getUser: mockGetUser,
      signInWithPassword: mockSignInWithPassword,
      signOut: vi.fn(),
    },
  })),
}));

vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: vi.fn(() => ({
    from: mockAdminFrom,
    auth: {
      admin: {
        createUser: mockCreateUser,
        deleteUser: mockDeleteUser,
      },
    },
  })),
}));

describe("CEO security & bootstrap", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetRateLimitForTests();
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "a".repeat(32);
    process.env.SUPABASE_SERVICE_ROLE_KEY = "b".repeat(32);
    process.env.CEO_BOOTSTRAP_PASSWORD = "TempBootstrap#Password99";
  });

  it("constantTimeMatch compares secrets without early mismatch leakage", () => {
    expect(constantTimeMatch("abc123", "abc123")).toBe(true);
    expect(constantTimeMatch("abc123", "abc124")).toBe(false);
    expect(constantTimeMatch("short", "longer-string")).toBe(false);
  });

  it("fails closed with 503 when DB permission error occurs during bootstrap status check", async () => {
    mockAdminFrom.mockImplementation((table: string) => {
      if (table === "platform_settings") {
        return {
          select: () => ({
            eq: () => ({
              maybeSingle: async () => ({
                data: null,
                error: { message: "permission denied for table platform_settings" },
              }),
            }),
          }),
        };
      }
      if (table === "platform_admins") {
        return {
          select: () => ({
            eq: async () => ({
              count: null,
              error: { message: "permission denied for table platform_admins" },
            }),
          }),
        };
      }
      return { insert: async () => ({ error: null }) };
    });

    const { POST } = await import("@/app/api/ceo/bootstrap/route");
    const req = new NextRequest("http://localhost:3000/api/ceo/bootstrap", {
      method: "POST",
      body: JSON.stringify({
        email: "ceo@instituteos.in",
        fullName: "CEO User",
        bootstrapPassword: "TempBootstrap#Password99",
        permanentPassword: "PermanentCeo#Password2026",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(503);
    const json = (await res.json()) as { error: { code: string } };
    expect(json.error.code).toBe("CEO_BOOTSTRAP_STATUS_FAILED");
    expect(mockCreateUser).not.toHaveBeenCalled();
  });

  it("rejects CEO bootstrap if already initialized", async () => {
    mockAdminFrom.mockImplementation((table: string) => {
      if (table === "platform_settings") {
        return {
          select: () => ({
            eq: () => ({
              maybeSingle: async () => ({
                data: { value_json: { initialized: true } },
                error: null,
              }),
            }),
          }),
        };
      }
      if (table === "platform_admins") {
        return {
          select: () => ({
            eq: async () => ({ count: 1, error: null }),
          }),
        };
      }
      return { insert: async () => ({ error: null }) };
    });

    const { POST } = await import("@/app/api/ceo/bootstrap/route");
    const req = new NextRequest("http://localhost:3000/api/ceo/bootstrap", {
      method: "POST",
      body: JSON.stringify({
        email: "ceo@instituteos.in",
        fullName: "CEO User",
        bootstrapPassword: "TempBootstrap#Password99",
        permanentPassword: "PermanentCeo#Password2026",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(403);
    const json = (await res.json()) as { error: { code: string } };
    expect(json.error.code).toBe("BOOTSTRAP_DISABLED");
  });

  it("rejects wrong bootstrap password with 401", async () => {
    mockAdminFrom.mockImplementation((table: string) => {
      if (table === "platform_settings") {
        return {
          select: () => ({
            eq: () => ({
              maybeSingle: async () => ({ data: null, error: null }),
            }),
          }),
        };
      }
      if (table === "platform_admins") {
        return {
          select: () => ({
            eq: async () => ({ count: 0, error: null }),
          }),
        };
      }
      return { insert: async () => ({ error: null }) };
    });

    const { POST } = await import("@/app/api/ceo/bootstrap/route");
    const req = new NextRequest("http://localhost:3000/api/ceo/bootstrap", {
      method: "POST",
      body: JSON.stringify({
        email: "ceo@instituteos.in",
        fullName: "CEO User",
        bootstrapPassword: "WrongPassword1!",
        permanentPassword: "PermanentCeo#Password2026",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(401);
  });

  it("rolls back created user if platform_settings upsert fails", async () => {
    mockCreateUser.mockResolvedValue({
      data: { user: { id: "user-ceo-1" } },
      error: null,
    });
    mockDeleteUser.mockResolvedValue({ error: null });
    mockAdminFrom.mockImplementation((table: string) => {
      if (table === "platform_settings") {
        return {
          select: () => ({
            eq: () => ({
              maybeSingle: async () => ({ data: null, error: null }),
            }),
          }),
          upsert: async () => ({ error: { message: "permission denied" } }),
        };
      }
      if (table === "platform_admins") {
        return {
          select: () => ({
            eq: async () => ({ count: 0, error: null }),
          }),
          insert: async () => ({ error: null }),
        };
      }
      if (table === "profiles") {
        return { upsert: async () => ({ error: null }) };
      }
      return { insert: async () => ({ error: null }) };
    });

    const { POST } = await import("@/app/api/ceo/bootstrap/route");
    const req = new NextRequest("http://localhost:3000/api/ceo/bootstrap", {
      method: "POST",
      body: JSON.stringify({
        email: "ceo@instituteos.in",
        fullName: "CEO User",
        bootstrapPassword: "TempBootstrap#Password99",
        permanentPassword: "PermanentCeo#Password2026",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(500);
    const json = (await res.json()) as { error: { code: string } };
    expect(json.error.code).toBe("BOOTSTRAP_STATE_PERSIST_FAILED");
    expect(mockDeleteUser).toHaveBeenCalledWith("user-ceo-1");
  });

  it("completes one-time bootstrap cleanly when permissions and state succeed", async () => {
    mockCreateUser.mockResolvedValue({
      data: { user: { id: "user-ceo-1" } },
      error: null,
    });
    mockSignInWithPassword.mockResolvedValue({ error: null });
    mockAdminFrom.mockImplementation((table: string) => {
      if (table === "platform_settings") {
        return {
          select: () => ({
            eq: () => ({
              maybeSingle: async () => ({ data: null, error: null }),
            }),
          }),
          upsert: async () => ({ error: null }),
        };
      }
      if (table === "platform_admins") {
        return {
          select: () => ({
            eq: async () => ({ count: 0, error: null }),
          }),
          insert: async () => ({ error: null }),
        };
      }
      if (table === "profiles") {
        return { upsert: async () => ({ error: null }) };
      }
      return { insert: async () => ({ error: null }) };
    });

    const { POST } = await import("@/app/api/ceo/bootstrap/route");
    const req = new NextRequest("http://localhost:3000/api/ceo/bootstrap", {
      method: "POST",
      body: JSON.stringify({
        email: "ceo@instituteos.in",
        fullName: "CEO User",
        bootstrapPassword: "TempBootstrap#Password99",
        permanentPassword: "PermanentCeo#Password2026",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(201);
    const json = (await res.json()) as {
      success: boolean;
      data: { initialized: boolean; bootstrapDisabled: boolean; signedIn: boolean };
    };
    expect(json.success).toBe(true);
    expect(json.data.initialized).toBe(true);
    expect(json.data.bootstrapDisabled).toBe(true);
    expect(json.data.signedIn).toBe(true);
  });

  it("rejects unauthenticated GET /api/ceo/overview with 401", async () => {
    mockGetUser.mockResolvedValue({
      data: { user: null },
      error: null,
    });

    const { GET } = await import("@/app/api/ceo/overview/route");
    const res = await GET();
    expect(res.status).toBe(401);
  });
});
