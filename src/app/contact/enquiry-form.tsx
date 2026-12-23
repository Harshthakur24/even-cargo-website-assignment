"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import type { EnquiryField } from "@/lib/enquiry-schema";
import { type FormState, sendEnquiry } from "./actions";
import styles from "./enquiry-form.module.css";

type Intent = "partner" | "general";

type Props = {
  intent: Intent;
  /** Made on the server, so a double click or a retry is stored only once. */
  submission: string;
};

const start: FormState = {};

export function EnquiryForm({ intent: initialIntent, submission }: Props) {
  const [state, action, sending] = useActionState(sendEnquiry, start);
  const [intent, setIntent] = useState<Intent>(initialIntent);
  // React resets the form after each submission, so the radios fall back to
  // whatever was last sent rather than to how the page first loaded.
  const sentIntent = state.values?.intent ?? initialIntent;
  const form = useRef<HTMLFormElement>(null);
  const receipt = useRef<HTMLDivElement>(null);

  // Take people to the outcome: the confirmation, or the first field to fix.
  useEffect(() => {
    if (state.reference) receipt.current?.focus();
    else if (state.errors) {
      form.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    }
  }, [state]);

  if (state.reference) {
    return (
      <div ref={receipt} className={styles.receipt} tabIndex={-1} role="status">
        <h2>Thank you. We have your message.</h2>
        <p>
          Your reference is <strong>{state.reference}</strong>. Quote it if you write to
          us again about this.
        </p>
      </div>
    );
  }

  const field = (name: EnquiryField) => ({
    id: name,
    name,
    defaultValue: state.values?.[name],
    "aria-invalid": state.errors?.[name] ? true : undefined,
    "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
  });

  return (
    <form ref={form} action={action} className={styles.form} noValidate>
      <input type="hidden" name="submission" value={submission} />

      <fieldset className={styles.intent}>
        <legend>What is this about?</legend>
        <label>
          <input
            type="radio"
            name="intent"
            value="partner"
            defaultChecked={sentIntent === "partner"}
            onChange={() => setIntent("partner")}
          />
          Partnering with Even Cargo
        </label>
        <label>
          <input
            type="radio"
            name="intent"
            value="general"
            defaultChecked={sentIntent === "general"}
            onChange={() => setIntent("general")}
          />
          Something else
        </label>
      </fieldset>

      <div className={styles.pair}>
        <div>
          <label htmlFor="name">Your name</label>
          <input {...field("name")} autoComplete="name" required />
          <FieldError name="name" state={state} />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input {...field("email")} type="email" autoComplete="email" required />
          <FieldError name="email" state={state} />
        </div>
      </div>

      <div>
        <label htmlFor="organisation">
          Organisation {intent === "general" && <span>(optional)</span>}
        </label>
        <input
          {...field("organisation")}
          autoComplete="organization"
          required={intent === "partner"}
        />
        <FieldError name="organisation" state={state} />
      </div>

      <div>
        <label htmlFor="message">Message</label>
        <textarea {...field("message")} rows={6} required />
        <FieldError name="message" state={state} />
      </div>

      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="subject_line">Leave this empty</label>
        <input id="subject_line" name="subject_line" tabIndex={-1} autoComplete="off" />
      </div>

      {state.problem && (
        <p className={styles.problem} role="alert">
          {state.problem}
        </p>
      )}

      <button type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function FieldError({ name, state }: { name: EnquiryField; state: FormState }) {
  const message = state.errors?.[name];
  return message ? (
    <p id={`${name}-error`} className={styles.error}>
      {message}
    </p>
  ) : null;
}
