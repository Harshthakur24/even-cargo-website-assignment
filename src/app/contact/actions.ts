"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { organisation } from "@/content/organisation";
import { type EnquiryField, enquirySchema } from "@/lib/enquiry-schema";
import { getDatabase } from "@/server/db";
import { submitEnquiry } from "@/server/enquiries";
import { clientAddress } from "@/server/http";

export type FormState = {
  reference?: string;
  problem?: string;
  errors?: Partial<Record<EnquiryField, string>>;
  values?: Partial<Record<EnquiryField, string>>;
};

const fields = ["intent", "name", "email", "organisation", "message"] as const;

export async function sendEnquiry(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const values = Object.fromEntries(
    fields.map((field) => [field, String(form.get(field) ?? "")]),
  );

  const parsed = enquirySchema.safeParse(values);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    const errors = Object.fromEntries(
      Object.entries(fieldErrors).map(([field, messages]) => [field, messages?.[0]]),
    );
    return { errors, values };
  }

  // People never see this field, so only a bot fills it in. Let it think it worked.
  if (form.get("subject_line")) return { reference: "EC-RECEIVED" };

  try {
    const result = await submitEnquiry(await getDatabase(), parsed.data, {
      sender: clientAddress(await headers()),
      idempotencyKey: form.get("submission")?.toString() || undefined,
    });

    if (result.status === "rate-limited") {
      const minutes = Math.ceil(result.retryAfterSeconds / 60);
      const wait = minutes === 1 ? "a minute" : `${minutes} minutes`;
      return {
        values,
        problem: `You’ve sent several messages already. Try again in ${wait}, or email ${organisation.email}.`,
      };
    }
    if (result.status === "key-reused") {
      return {
        values,
        problem: "This form was already sent. Reload the page to send another message.",
      };
    }
    return { reference: result.reference };
  } catch (error) {
    console.error("Could not store an enquiry", error);
    return {
      values,
      problem: `We couldn’t save your message. Try again, or email ${organisation.email}.`,
    };
  }
}
