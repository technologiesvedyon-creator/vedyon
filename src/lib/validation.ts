import { z } from "zod";

export const enquiryCategories = [
  "Custom software",
  "Digital transformation",
  "AI and automation",
  "Technology partnership",
  "Product development",
  "Other",
] as const;

export type EnquiryCategory = (typeof enquiryCategories)[number];

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(150, "Email must be 150 characters or fewer."),
  company: z
    .string()
    .trim()
    .min(1, "Please enter your company or organization name.")
    .max(120, "Company name must be 120 characters or fewer."),
  enquiryType: z.enum(enquiryCategories, {
    errorMap: () => ({ message: "Please select the nature of your enquiry." }),
  }),
  challenge: z
    .string()
    .trim()
    .min(15, "Please describe your project or business challenge in at least 15 characters.")
    .max(2000, "Project challenge must be 2,000 characters or fewer."),
  message: z
    .string()
    .trim()
    .max(2000, "Additional message must be 2,000 characters or fewer.")
    .optional()
    .default(""),
  // Honeypot anti-spam field (must remain empty)
  website: z.string().max(0).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
