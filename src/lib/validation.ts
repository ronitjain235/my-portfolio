import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, { error: "Please enter your name." }).max(100, { error: "Name is too long." }),
  email: z
    .string()
    .trim()
    .max(200, { error: "Email is too long." })
    .pipe(z.email({ error: "Please enter a valid email address." })),
  subject: z.string().trim().min(3, { error: "Please add a subject." }).max(150, { error: "Subject is too long." }),
  message: z
    .string()
    .trim()
    .min(10, { error: "Message should be at least 10 characters." })
    .max(5000, { error: "Message is too long (5000 characters max)." }),
  /** Honeypot: humans never see or fill this. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = "name" | "email" | "subject" | "message";
