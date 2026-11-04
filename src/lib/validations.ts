import { z } from "zod";

export const passwordSchema = z
  .string()
  .min(6, "Password must be at least 6 characters")
  .regex(/[A-Z]/, "Include at least one uppercase letter")
  .regex(/[a-z]/, "Include at least one lowercase letter");

export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});
export type LoginValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.email("Enter a valid email address"),
  photoUrl: z.union([z.literal(""), z.url("Enter a valid URL starting with https://").refine((v) => /^https?:\/\//i.test(v), "Use an http(s) link")]),
  password: passwordSchema,
});
export type RegisterValues = z.infer<typeof registerSchema>;

export const studioFormSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(100),
  category: z.enum(["photo-studio", "sound-stage", "podcast-lounge", "music-suite", "art-workshop"], "Choose a category"),
  hourlyRate: z.number({ error: "Enter an hourly rate" }).positive("Rate must be greater than 0").max(10000),
  securityDeposit: z.number({ error: "Enter a deposit (0 if none)" }).min(0, "Deposit cannot be negative").max(100000),
  maxCapacity: z.number({ error: "Enter the maximum capacity" }).int("Use a whole number").min(1).max(500),
  address: z.string().trim().min(5, "Enter the street address").max(200),
  city: z.string().trim().min(2, "Enter the city").max(80),
  description: z.string().trim().min(30, "Describe the space in at least 30 characters").max(4000),
  rules: z.string().max(2000).optional(),
  status: z.enum(["active", "inactive"]),
});
export type StudioFormValues = z.infer<typeof studioFormSchema>;

export const reviewSchema = z.object({
  rating: z.number().int().min(1, "Choose a star rating").max(5),
  comment: z.string().trim().min(10, "Write at least 10 characters").max(1000),
});
