import { z } from "zod";

export const LOCALES = ["en", "hi", "mr"] as const;
export type AppLocale = (typeof LOCALES)[number];

export const slugSchema = z
  .string()
  .trim()
  .min(3, "Slug must be at least 3 characters")
  .max(50, "Slug must be at most 50 characters")
  .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only");

export const createInstituteSchema = z.object({
  name: z.string().trim().min(2, "Institute name is required").max(140),
  slug: slugSchema,
  defaultLocale: z.enum(LOCALES).default("en"),
  primaryColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Must be a 6-digit hex color")
    .default("#1d4ed8"),
  planCode: z.string().trim().min(2).max(40).default("starter"),
  contactEmail: z.string().trim().email().optional().or(z.literal("")),
  contactPhone: z.string().trim().min(7).max(20).optional().or(z.literal("")),
  directorFullName: z.string().trim().min(2).max(120).optional().or(z.literal("")),
  directorEmail: z.string().trim().email().optional().or(z.literal("")),
  directorPhone: z.string().trim().min(7).max(20).optional().or(z.literal("")),
});

export const patchInstituteSchema = z.object({
  organizationId: z.string().uuid(),
  name: z.string().trim().min(2).max(140).optional(),
  status: z.enum(["active", "suspended"]).optional(),
  planCode: z.string().trim().min(2).max(40).optional(),
  subscriptionStatus: z
    .enum(["trialing", "active", "past_due", "canceled"])
    .optional(),
});

export const inviteDirectorSchema = z.object({
  organizationId: z.string().uuid(),
  fullName: z.string().trim().min(2, "Director name is required").max(120),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().min(7).max(20).optional().or(z.literal("")),
});

export const ceoBootstrapSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  bootstrapPassword: z.string().min(1, "Bootstrap password is required"),
  permanentPassword: z
    .string()
    .min(12, "Permanent password must be at least 12 characters")
    .max(128)
    .regex(/[A-Z]/, "Include at least one uppercase letter")
    .regex(/[a-z]/, "Include at least one lowercase letter")
    .regex(/[0-9]/, "Include at least one number")
    .regex(/[^A-Za-z0-9]/, "Include at least one symbol"),
});

export const ceoLoginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});

export const ceoChangePasswordSchema = z.object({
  newPassword: z
    .string()
    .min(12, "Password must be at least 12 characters")
    .max(128)
    .regex(/[A-Z]/, "Include at least one uppercase letter")
    .regex(/[a-z]/, "Include at least one lowercase letter")
    .regex(/[0-9]/, "Include at least one number")
    .regex(/[^A-Za-z0-9]/, "Include at least one symbol"),
});

export const marketingDemoInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your name").max(120),
  instituteName: z.string().trim().min(2, "Enter institute name").max(140),
  email: z.string().trim().email("Enter a valid work email"),
  phone: z.string().trim().min(8, "Enter a valid phone number").max(20),
  city: z.string().trim().min(2).max(80).optional().or(z.literal("")),
  studentBand: z
    .enum(["under_200", "200_1000", "1000_5000", "5000_plus"])
    .default("200_1000"),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});
