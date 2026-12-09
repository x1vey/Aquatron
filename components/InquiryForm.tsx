"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { PHONE_DISPLAY, PHONE_TEL, SMS_DISCLOSURE, STATES } from "@/lib/company";

type Errors = Record<string, string>;

const SERVICES = [
  "Irrigation repair or maintenance",
  "New irrigation system",
  "Landscape lighting",
  "Drainage",
  "Winterization",
  "Something else",
];

export function InquiryForm({
  intent = "service",
  submitLabel,
  id,
}: {
  intent?: "service" | "career";
  submitLabel?: string;
  id?: string;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const career = intent === "career";
  const label = submitLabel ?? (career ? "Send application" : "Send request");

  function validate(data: FormData) {
    const next: Errors = {};
    const required = ["firstName", "lastName", "email", "phone", "message"] as const;
    for (const key of required) {
      if (!String(data.get(key) || "").trim()) next[key] = "Please fill this in.";
    }
    const email = String(data.get("email") || "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter an email like name@example.com.";
    const phone = String(data.get("phone") || "");
    if (phone.trim() && phone.replace(/\D/g, "").length < 10) next.phone = "Enter a 10-digit phone number.";
    return next;
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = validate(data);
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setPending(true);
    router.push(`/thank-you?${new URLSearchParams({ intent }).toString()}`);
  }

  function clearError(event: React.FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name;
    if (name && errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest);
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form id={id} ref={formRef} className="form-card" onSubmit={onSubmit} onInput={clearError} noValidate>
      <h2>{career ? "Apply now" : "Get an estimate"}</h2>
      <p>{career ? "Send us your details and, if you have one, your resume." : "Tell us a little about the job and we'll call you to set up a visit."}</p>

      <div className="form-grid">
        <Field label="First name" name="firstName" autoComplete="given-name" error={errors.firstName} />
        <Field label="Last name" name="lastName" autoComplete="family-name" error={errors.lastName} />
        <Field label="Email" name="email" type="email" autoComplete="email" inputMode="email" error={errors.email} />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" error={errors.phone} />

        {!career ? (
          <label className="field full" htmlFor="field-service">
            <span>
              What do you need? <span className="optional">(optional)</span>
            </span>
            <select id="field-service" name="service" defaultValue="">
              <option value="">Choose a service</option>
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <Field label="Street address" name="street" autoComplete="address-line1" optional full />
        <Field label="City" name="city" autoComplete="address-level2" optional />
        <div className="form-grid" style={{ marginTop: 0, gap: 12 }}>
          <label className="field" htmlFor="field-state">
            <span>
              State <span className="optional">(optional)</span>
            </span>
            <select id="field-state" name="state" autoComplete="address-level1" defaultValue="Georgia">
              {STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </label>
          <Field label="ZIP" name="zip" autoComplete="postal-code" inputMode="numeric" optional />
        </div>

        <Field
          label={career ? "Tell us about your experience" : "How can we help?"}
          name="message"
          multiline
          error={errors.message}
        />

        {career ? (
          <label className="field full" htmlFor="field-resume">
            <span>
              Resume <span className="optional">(optional · PDF, Word or text)</span>
            </span>
            <input id="field-resume" name="resume" type="file" accept=".pdf,.doc,.docx,.rtf,.txt" />
          </label>
        ) : null}
      </div>

      {errorCount > 0 ? (
        <p className="form-alert" role="alert">
          {errorCount === 1 ? "One field needs attention." : `${errorCount} fields need attention.`}
        </p>
      ) : null}

      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={pending} aria-disabled={pending}>
          {pending ? "Sending…" : label}
          {!pending ? <Icon name="arrow" size={16} /> : null}
        </button>
        {!career ? (
          <span className="hint">
            or call <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          </span>
        ) : null}
      </div>

      <details className="form-note">
        <summary>About text messages</summary>
        <p>{SMS_DISCLOSURE}</p>
      </details>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  inputMode,
  error,
  multiline = false,
  optional = false,
  full = false,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  error?: string;
  multiline?: boolean;
  optional?: boolean;
  full?: boolean;
}) {
  const id = `field-${name}`;
  const errId = `${id}-error`;
  const common = {
    id,
    name,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errId : undefined,
    required: !optional,
  };
  return (
    <div className={`field${multiline || full ? " full" : ""}`}>
      <label htmlFor={id} className="label">
        {label} {optional ? <span className="optional">(optional)</span> : null}
      </label>
      {multiline ? <textarea {...common} /> : <input {...common} type={type} inputMode={inputMode} />}
      {error ? (
        <span id={errId} className="error">
          <Icon name="alert" size={14} />
          {error}
        </span>
      ) : null}
    </div>
  );
}
