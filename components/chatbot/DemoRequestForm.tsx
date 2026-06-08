"use client";

import { FormEvent, useState } from "react";
import { DEMO_PRIVACY_NOTE } from "@/lib/constants";
import { submitDemoRequest } from "@/lib/chatbotApi";
import { validateDemoRequest } from "@/lib/validation";
import type { DemoRequestData } from "@/types/chatbot";
import { DEMO_SUCCESS_MESSAGE } from "@/data/chatbotResponses";

type DemoRequestFormProps = {
  onSuccess: (message: string) => void;
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
};

export default function DemoRequestForm({ onSuccess }: DemoRequestFormProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateDemoRequest({
      name: form.name,
      email: form.email,
      phone: form.phone,
      message: form.message,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload: DemoRequestData = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      ...(form.phone.trim() ? { phone: form.phone.trim() } : {}),
      ...(form.company.trim() ? { company: form.company.trim() } : {}),
    };

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitDemoRequest(payload);
      setForm(initialForm);
      setIsSuccess(true);
      onSuccess(DEMO_SUCCESS_MESSAGE);
    } catch {
      setSubmitError("We couldn't submit your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <p className="text-xs font-medium text-emerald-700 sm:text-sm" role="status">
        Request submitted successfully.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2" noValidate>
      <FormField label="Name" required error={errors.name}>
        <input
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          className={inputClassName(Boolean(errors.name))}
          placeholder="Your name"
          aria-invalid={Boolean(errors.name)}
          disabled={isSubmitting}
        />
      </FormField>

      <FormField label="Email" required error={errors.email}>
        <input
          type="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          className={inputClassName(Boolean(errors.email))}
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          disabled={isSubmitting}
          autoComplete="email"
        />
      </FormField>

      <FormField label="Phone (optional)" error={errors.phone}>
        <input
          type="tel"
          value={form.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          className={inputClassName(Boolean(errors.phone))}
          placeholder="+94..."
          aria-invalid={Boolean(errors.phone)}
          disabled={isSubmitting}
          autoComplete="tel"
        />
      </FormField>

      <FormField label="Company (optional)" error={errors.company}>
        <input
          value={form.company}
          onChange={(event) => updateField("company", event.target.value)}
          className={inputClassName(Boolean(errors.company))}
          placeholder="Your organization"
          disabled={isSubmitting}
        />
      </FormField>

      <FormField label="Message" required error={errors.message}>
        <textarea
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className={`${inputClassName(Boolean(errors.message))} min-h-14 resize-none`}
          placeholder="Tell us what you need"
          aria-invalid={Boolean(errors.message)}
          disabled={isSubmitting}
        />
      </FormField>

      {submitError ? (
        <p className="text-xs text-red-600" role="alert">
          {submitError}
        </p>
      ) : null}

      <p className="text-[10px] leading-relaxed text-slate-500 sm:text-xs">{DEMO_PRIVACY_NOTE}</p>

      <button
        type="submit"
        disabled={isSubmitting}
        className="glass glass-hover w-full rounded-lg px-4 py-2 text-sm font-semibold text-gray-800 transition focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-60 sm:rounded-xl"
      >
        {isSubmitting ? "Sending..." : "Send"}
      </button>
    </form>
  );
}

function inputClassName(hasError: boolean) {
  return `w-full rounded-lg glass px-3 py-1.5 text-xs text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-blue-200 sm:rounded-xl sm:text-sm ${
    hasError ? "border-red-300 ring-1 ring-red-200" : "glass-hover"
  }`;
}

function FormField({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-0.5 block text-xs font-semibold text-slate-600">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      {children}
      {error ? (
        <span className="mt-0.5 block text-xs text-red-500" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
