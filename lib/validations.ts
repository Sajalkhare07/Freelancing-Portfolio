import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  projectType: z.string().min(1, "Choose a project type."),
  budget: z.string().optional(),
  message: z.string().min(20, "Tell me a little more about the project.")
});

export type ContactPayload = z.infer<typeof contactSchema>;
