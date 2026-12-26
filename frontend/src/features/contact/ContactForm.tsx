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

const inputClassName = `
  w-full rounded-xl
  border border-[var(--color-border)]
  bg-[var(--color-background)]
  px-3.5 py-2.5
  text-sm leading-relaxed
  text-[var(--color-text-primary)]
  placeholder:text-[var(--color-text-muted)]
  transition-[border-color,box-shadow]
  duration-200
  focus:border-[#A895FF]
  focus:outline-none
  focus:ring-2 focus:ring-[#7955FF]/20
  aria-invalid:border-[#F87171]
  aria-invalid:focus:ring-[#F87171]/20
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
    useState("");

  const formRef = useRef<HTMLFormElement>(null);

  const deliveryEnabled: boolean =
    form.delivery.enabled;

  function handleChange(
    field: ContactFieldName,
    value: string,
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSubmissionNotice("");

    if (errors[field]) {
      setErrors((previous) => ({
        ...previous,
        [field]: validateField(field, value),
      }));
    }
  }

  function handleBlur(field: ContactFieldName) {
    if (!values[field].trim() && !errors[field]) {
      return;
    }

    setErrors((previous) => ({
      ...previous,
      [field]: validateField(field, values[field]),
    }));
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setSubmissionNotice("");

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

    // Direct delivery will be implemented
    // during backend integration.
    if (!deliveryEnabled) {
      setSubmissionNotice(
        form.delivery.unavailableMessage,
      );

      return;
    }

    setSubmissionNotice(
      "Message delivery has not been connected yet.",
    );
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

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="
        relative flex min-w-0 flex-col
        overflow-hidden rounded-3xl
        border border-[var(--color-border)]
        bg-[var(--color-surface)]
        p-5 sm:p-6
      "
    >
      {/* Decorative atmospheric lighting */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-24 -top-24
          h-64 w-64 rounded-full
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

      <div className="relative flex flex-1 flex-col gap-4">

        {/* Compact form heading */}
        <div className="flex min-w-0 items-start gap-3">
          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl
              border border-[#7955FF]/25
              bg-[#7955FF]/10
              text-[#A895FF]
            "
          >
            <ContactIcon name="message" size={21} />
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <h3
              id="contact-form-heading"
              className="
                text-2xl font-semibold tracking-tight
                text-[var(--color-text-primary)]
              "
            >
              {form.title}
            </h3>

            <p
              className="
                text-sm leading-relaxed
                text-[var(--color-text-secondary)]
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
          className="flex flex-1 flex-col gap-3"
        >
          {/* Name and email fields */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(["name", "email"] as const).map(
              (field) => {
                const configuration =
                  form.fields[field];

                const fieldId = `contact-${field}`;
                const errorId = `${fieldId}-error`;

                return (
                  <div
                    key={field}
                    className="flex min-w-0 flex-col gap-1.5"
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
          <div className="flex flex-col gap-1.5">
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
          <div className="flex flex-1 flex-col gap-1.5">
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
              rows={3}
              value={values.message}
              placeholder={form.fields.message.placeholder}
              maxLength={form.fields.message.maxLength}
              required={form.fields.message.required}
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
                min-h-20 flex-1 resize-y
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
            className="
              group flex min-h-11 w-full
              items-center justify-center gap-3
              rounded-xl
              bg-gradient-to-r
              from-[#6845E8] to-[#7955FF]
              px-5 py-2.5
              text-sm font-semibold text-white
              shadow-[0_8px_24px_rgba(121,85,255,0.18)]
              transition-[transform,box-shadow]
              duration-300
              hover:shadow-[0_8px_32px_rgba(121,85,255,0.32)]
              motion-safe:hover:-translate-y-0.5
              motion-safe:active:scale-[0.99]
              motion-reduce:transition-none
            "
          >
            <span>
              {deliveryEnabled
                ? form.submitLabel
                : "Prepare Message"}
            </span>

            <ContactIcon
              name="send"
              size={18}
              className="
                transition-transform duration-300
                motion-safe:group-hover:translate-x-0.5
              "
            />
          </button>

          {/* Submission feedback */}
          <div
            role="status"
            aria-live="polite"
            className={submissionNotice ? "" : "sr-only"}
          >
            {submissionNotice && (
              <div
                className="
                  flex flex-col gap-3
                  rounded-xl
                  border border-[#FBBF24]/20
                  bg-[#FBBF24]/[0.05]
                  p-4
                "
              >
                <div className="flex items-start gap-3">
                  <ContactIcon
                    name="alert-circle"
                    size={19}
                    className="mt-0.5 shrink-0 text-[#FBBF24]"
                  />

                  <p
                    className="
                      text-sm leading-relaxed
                      text-[var(--color-text-secondary)]
                    "
                  >
                    {submissionNotice}
                  </p>
                </div>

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
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}