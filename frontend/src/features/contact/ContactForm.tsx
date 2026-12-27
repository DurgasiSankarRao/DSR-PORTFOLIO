"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";

import {
  contactConfig,
  type ContactFieldName,
} from "@/config/contact.config";

import { siteConfig } from "@/config/site.config";

import ContactIcon from "./ContactIcon";

type FormValues = Record<ContactFieldName, string>;

type FormErrors = Partial<
  Record<ContactFieldName, string>
>;

type SubmissionNotice = {
  type: "success" | "error" | "warning";
  message: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const fieldNames: ContactFieldName[] = [
  "name",
  "email",
  "subject",
  "message",
];

const REQUEST_TIMEOUT = 15000;

const inputClassName = `
  w-full rounded-lg
  border border-[var(--color-border)]
  bg-[var(--color-background)]
  px-3 py-2
  text-base leading-normal sm:text-sm
  text-[var(--color-text-primary)]
  placeholder:text-[var(--color-text-muted)]
  transition-[border-color,box-shadow]
  duration-200
  focus:border-[#A895FF]
  focus:outline-none
  focus:ring-2 focus:ring-[#7955FF]/20
  aria-invalid:border-[#F87171]
  aria-invalid:focus:ring-[#F87171]/20
  disabled:cursor-not-allowed
  disabled:opacity-60
  motion-reduce:transition-none
`;

function validateField(
  field: ContactFieldName,
  value: string,
): string | undefined {
  const trimmedValue = value.trim();
  const configuration = contactConfig.form.fields[field];

  if (configuration.required && !trimmedValue) {
    return `${configuration.label} is required.`;
  }

  if (
    "minLength" in configuration &&
    trimmedValue.length < configuration.minLength
  ) {
    return `Please enter at least ${configuration.minLength} characters.`;
  }

  if (trimmedValue.length > configuration.maxLength) {
    return `Please enter no more than ${configuration.maxLength} characters.`;
  }

  if (
    field === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)
  ) {
    return "Please enter a valid email address.";
  }

  return undefined;
}

export default function ContactForm() {
  const { form } = contactConfig;

  const [values, setValues] =
    useState<FormValues>(initialValues);

  const [errors, setErrors] =
    useState<FormErrors>({});

  const [submissionNotice, setSubmissionNotice] =
    useState<SubmissionNotice | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const submissionLock = useRef(false);

  const deliveryEnabled: boolean =
    form.delivery.enabled;

  function handleChange(
    field: ContactFieldName,
    value: string,
  ) {
    if (submissionLock.current) {
      return;
    }

    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSubmissionNotice(null);

    if (errors[field]) {
      setErrors((previous) => ({
        ...previous,
        [field]: validateField(field, value),
      }));
    }
  }

  function handleBlur(field: ContactFieldName) {
    if (submissionLock.current) {
      return;
    }

    if (!values[field].trim() && !errors[field]) {
      return;
    }

    setErrors((previous) => ({
      ...previous,
      [field]: validateField(field, values[field]),
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (submissionLock.current) {
      return;
    }

    setSubmissionNotice(null);

    const nextErrors: FormErrors = {};

    for (const field of fieldNames) {
      const error = validateField(
        field,
        values[field],
      );

      if (error) {
        nextErrors[field] = error;
      }
    }

    setErrors(nextErrors);

    const firstInvalidField = fieldNames.find(
      (field) => nextErrors[field],
    );

    if (firstInvalidField) {
      formRef.current
        ?.querySelector<
          HTMLInputElement | HTMLTextAreaElement
        >(`[name="${firstInvalidField}"]`)
        ?.focus();

      return;
    }

    if (!deliveryEnabled) {
      setSubmissionNotice({
        type: "warning",
        message: form.delivery.unavailableMessage,
      });

      return;
    }

    submissionLock.current = true;
    setIsSubmitting(true);

    const controller = new AbortController();

    const timeoutId = window.setTimeout(() => {
      controller.abort();
    }, REQUEST_TIMEOUT);

    try {
      const response = await fetch(
        form.delivery.endpoint,
        {
          method: "POST",

          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),

          signal: controller.signal,
        },
      );

      if (!response.ok) {
        setSubmissionNotice({
          type: "error",
          message:
            response.status === 429
              ? "Too many requests. Please try again later or contact me directly by email."
              : form.delivery.errorMessage,
        });

        return;
      }

      const result: unknown = await response.json();

      if (
        typeof result !== "object" ||
        result === null ||
        !("ok" in result) ||
        result.ok !== true
      ) {
        setSubmissionNotice({
          type: "error",
          message: form.delivery.errorMessage,
        });

        return;
      }

      setValues(initialValues);
      setErrors({});

      setSubmissionNotice({
        type: "success",
        message: form.delivery.successMessage,
      });
    } catch (error) {
      const timedOut =
        error instanceof Error &&
        error.name === "AbortError";

      setSubmissionNotice({
        type: "error",
        message: timedOut
          ? "The request timed out. Your message may have been received, but delivery could not be confirmed. Please wait before trying again."
          : form.delivery.networkErrorMessage,
      });
    } finally {
      window.clearTimeout(timeoutId);

      submissionLock.current = false;
      setIsSubmitting(false);
    }
  }

  const emailBody = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    "",
    values.message.trim(),
  ].join("\n");

  const emailHref =
    `mailto:${siteConfig.author.email}` +
    `?subject=${encodeURIComponent(values.subject.trim())}` +
    `&body=${encodeURIComponent(emailBody)}`;

  const noticeColor =
    submissionNotice?.type === "success"
      ? "#34D399"
      : submissionNotice?.type === "error"
        ? "#F87171"
        : "#FBBF24";

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="
        relative flex min-w-0 flex-col
        overflow-hidden rounded-2xl
        border border-[var(--color-border)]
        bg-[var(--color-surface)]
        p-3 sm:p-4
      "
    >
      {/* Decorative atmospheric lighting */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-16 -top-16
          h-48 w-48 rounded-full
        "
        style={{
          background:
            "radial-gradient(circle, rgba(121, 85, 255, 0.08), transparent 70%)",
        }}
      />

      {/* Decorative top accent */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-x-10 top-0 h-px
          bg-gradient-to-r
          from-transparent
          via-[#A895FF]/50
          to-transparent
        "
      />

      <div className="relative flex flex-1 flex-col gap-3">

        {/* Compact form heading */}
        <div className="flex min-w-0 items-start gap-2.5">
          <div
            className="
              flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-lg
              border border-[#7955FF]/25
              bg-[#7955FF]/10
              text-[#A895FF]
            "
          >
            <ContactIcon name="message" size={18} />
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <h3
              id="contact-form-heading"
              className="
                text-xl font-semibold tracking-tight
                text-[var(--color-text-primary)]
                sm:text-2xl
              "
            >
              {form.title}
            </h3>

            <p
              className="
                text-xs leading-relaxed
                text-[var(--color-text-secondary)]
                sm:text-sm
              "
            >
              {form.description}
            </p>
          </div>
        </div>

        {/* Contact form */}
        <form
          ref={formRef}
          aria-label={contactConfig.accessibility.formLabel}
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-1 flex-col gap-2.5"
        >
          {/* Name and email fields */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {(["name", "email"] as const).map(
              (field) => {
                const configuration =
                  form.fields[field];

                const fieldId = `contact-${field}`;
                const errorId = `${fieldId}-error`;

                return (
                  <div
                    key={field}
                    className="flex min-w-0 flex-col gap-1"
                  >
                    <label
                      htmlFor={fieldId}
                      className="
                        text-sm font-medium
                        text-[var(--color-text-primary)]
                      "
                    >
                      {configuration.label}

                      <span
                        aria-hidden="true"
                        className="ml-1 text-[#A895FF]"
                      >
                        *
                      </span>
                    </label>

                    <input
                      id={fieldId}
                      name={field}
                      type={
                        field === "email"
                          ? "email"
                          : "text"
                      }
                      autoComplete={
                        field === "email"
                          ? "email"
                          : "name"
                      }
                      value={values[field]}
                      placeholder={configuration.placeholder}
                      maxLength={configuration.maxLength}
                      required={configuration.required}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors[field])}
                      aria-describedby={
                        errors[field]
                          ? errorId
                          : undefined
                      }
                      onChange={(event) =>
                        handleChange(
                          field,
                          event.target.value,
                        )
                      }
                      onBlur={() => handleBlur(field)}
                      className={inputClassName}
                    />

                    {errors[field] && (
                      <p
                        id={errorId}
                        className="text-xs text-[#F87171]"
                      >
                        {errors[field]}
                      </p>
                    )}
                  </div>
                );
              },
            )}
          </div>

          {/* Subject field */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="contact-subject"
              className="
                text-sm font-medium
                text-[var(--color-text-primary)]
              "
            >
              {form.fields.subject.label}

              <span
                aria-hidden="true"
                className="ml-1 text-[#A895FF]"
              >
                *
              </span>
            </label>

            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={values.subject}
              placeholder={form.fields.subject.placeholder}
              maxLength={form.fields.subject.maxLength}
              required={form.fields.subject.required}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject
                  ? "contact-subject-error"
                  : undefined
              }
              onChange={(event) =>
                handleChange(
                  "subject",
                  event.target.value,
                )
              }
              onBlur={() => handleBlur("subject")}
              className={inputClassName}
            />

            {errors.subject && (
              <p
                id="contact-subject-error"
                className="text-xs text-[#F87171]"
              >
                {errors.subject}
              </p>
            )}
          </div>

            {/* Message field */}
            <div className="flex flex-col gap-1 lg:flex-1">
              <label
                htmlFor="contact-message"
                className="
                  text-sm font-medium
                  text-[var(--color-text-primary)]
                "
              >
                {form.fields.message.label}

                <span
                  aria-hidden="true"
                  className="ml-1 text-[#A895FF]"
                >
                  *
                </span>
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={2}
                value={values.message}
                placeholder={form.fields.message.placeholder}
                maxLength={form.fields.message.maxLength}
                required={form.fields.message.required}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message
                    ? "contact-message-error contact-message-count"
                    : "contact-message-count"
                }
                onChange={(event) =>
                  handleChange(
                    "message",
                    event.target.value,
                  )
                }
                onBlur={() => handleBlur("message")}
                className={`
                  ${inputClassName}
                  min-h-16 resize-y lg:flex-1
                `}
              />

              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="text-xs text-[#F87171]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <span
                  id="contact-message-count"
                  className="
                    shrink-0 font-mono text-xs
                    text-[var(--color-text-muted)]
                  "
                >
                  {values.message.length}
                  {" / "}
                  {form.fields.message.maxLength}
                      </span>
                        </div>
                        </div>

          {/* Submit action */}
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="
              group flex min-h-11 w-full
              items-center justify-center gap-3
              rounded-xl
              bg-gradient-to-r
              from-[#6845E8] to-[#7955FF]
              px-4 py-2
              text-sm font-semibold text-white
              shadow-[0_8px_24px_rgba(121,85,255,0.18)]
              transition-[transform,box-shadow,opacity]
              duration-300
              enabled:hover:shadow-[0_8px_32px_rgba(121,85,255,0.32)]
              motion-safe:enabled:hover:-translate-y-0.5
              motion-safe:enabled:active:scale-[0.99]
              disabled:cursor-not-allowed
              disabled:opacity-70
              motion-reduce:transition-none
            "
          >
            <span>
              {isSubmitting
                ? form.submittingLabel
                : deliveryEnabled
                  ? form.submitLabel
                  : "Prepare Message"}
            </span>

            {isSubmitting ? (
              <span
                aria-hidden="true"
                className="
                  h-[18px] w-[18px]
                  shrink-0 rounded-full
                  border-2 border-white/30
                  border-t-white
                  motion-safe:animate-spin
                "
              />
            ) : (
              <ContactIcon
                name="send"
                size={18}
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-0.5
                "
              />
            )}
          </button>

          {/* Third-party processing disclosure */}
          {deliveryEnabled && (
            <p
              className="
                text-center text-xs leading-relaxed
                text-[var(--color-text-muted)]
              "
            >
              Your message and contact details are processed
              securely through{" "}
              <a
                href="https://formspree.io/legal/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-[#A895FF]
                  underline-offset-2
                  hover:underline
                "
              >
                Formspree
              </a>
              .
            </p>
          )}

          {/* Submission feedback */}
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className={submissionNotice ? "" : "sr-only"}
          >
            {isSubmitting && !submissionNotice && (
              <span>{form.submittingLabel}</span>
            )}

            {submissionNotice && (
              <div
                className="
                  flex flex-col gap-3
                  rounded-lg border p-3
                "
                style={{
                  borderColor: `${noticeColor}33`,
                  backgroundColor: `${noticeColor}0D`,
                }}
              >
                <div className="flex items-start gap-2.5">
                  {submissionNotice.type === "success" ? (
                    <svg
                      aria-hidden="true"
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="
                        mt-0.5 shrink-0
                        text-[#34D399]
                      "
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="m8 12 2.5 2.5L16 9" />
                    </svg>
                  ) : (
                    <span
                      className="mt-0.5 shrink-0"
                      style={{ color: noticeColor }}
                    >
                      <ContactIcon
                        name="alert-circle"
                        size={19}
                      />
                    </span>
                  )}

                  <div className="flex min-w-0 flex-col gap-1">
                    <p
                      className="text-sm font-semibold"
                      style={{ color: noticeColor }}
                    >
                      {submissionNotice.type === "success"
                        ? "Message Sent Successfully"
                        : submissionNotice.type === "error"
                          ? "Unable to Confirm Delivery"
                          : "Message Delivery Unavailable"}
                    </p>

                    <p
                      className="
                        text-sm leading-relaxed
                        text-[var(--color-text-secondary)]
                      "
                    >
                      {submissionNotice.message}
                    </p>
                  </div>
                </div>

                {submissionNotice.type !== "success" && (
                  <a
                    href={emailHref}
                    className="
                      inline-flex min-h-11
                      items-center justify-center gap-2
                      rounded-lg
                      border border-[#A895FF]/25
                      bg-[#7955FF]/10
                      px-4 py-2
                      text-sm font-medium text-[#A895FF]
                      transition-colors
                      hover:bg-[#7955FF]/20
                    "
                  >
                    <ContactIcon name="mail" size={17} />

                    Open Email Application
                  </a>
                )}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}