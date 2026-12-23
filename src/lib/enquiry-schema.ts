import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters.`)
    .transform((value) => value || undefined)
    .optional();

export const enquirySchema = z
  .strictObject({
    intent: z.enum(["partner", "general"], "Choose what this is about."),
    name: z
      .string("Tell us your name.")
      .trim()
      .min(1, "Tell us your name.")
      .max(120, "Keep this under 120 characters."),
    email: z
      .string("Enter an email address we can reply to.")
      .trim()
      .toLowerCase()
      .max(254, "That address is too long.")
      .pipe(z.email("Enter an email address like name@example.com.")),
    organisation: optionalText(160),
    message: z
      .string("Write a short message.")
      .trim()
      .min(10, "Write at least a sentence so we know how to help.")
      .max(4000, "Keep this under 4,000 characters."),
  })
  .refine((value) => value.intent !== "partner" || value.organisation, {
    path: ["organisation"],
    message: "Tell us which organisation you represent.",
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof EnquiryInput;
