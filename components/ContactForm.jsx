"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/app/contact/actions";
import { siteConfig } from "@/lib/site-data";
import Button from "./Button";
import Icon from "./Icon";

const initialState = { status: "idle" };

const labelClass =
  "block font-sans text-xs font-bold uppercase tracking-wider text-fox-green mb-2";
const inputClass =
  "w-full px-5 py-4 border-2 border-sage/30 rounded-2xl bg-cream/40 font-body text-base text-charcoal focus:outline-none focus:border-fox-green/50 focus:ring-0 transition-colors placeholder:text-charcoal-light/50 aria-[invalid=true]:border-red-700/60";

function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {optional && (
          <span className="ml-1.5 normal-case tracking-normal font-medium text-charcoal-light/60">
            (optional)
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 font-body text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );
  const successRef = useRef(null);
  const values = state.values ?? {};
  const errors = state.errors ?? {};

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="scroll-mt-28 bg-white rounded-[2rem] border border-sage/25 p-10 md:p-12 text-center outline-none"
      >
        <span className="mx-auto grid place-items-center w-14 h-14 rounded-full bg-fox-green text-gold-light">
          <Icon name="Check" className="w-6 h-6" strokeWidth={2} />
        </span>
        <p className="mt-6 font-script text-3xl text-gold">
          Thanks{state.firstName ? `, ${state.firstName}` : ""}.
        </p>
        <h2 className="mt-2 font-display text-2xl text-fox-green">
          Your message is on its way to Wes.
        </h2>
        <p className="mt-3 text-charcoal-light font-body">
          No automated follow-up sequence. Just a real response, personally.
        </p>
      </div>
    );
  }

  const describedBy = (key) => (errors[key] ? `${key}-error` : undefined);

  return (
    <form
      action={formAction}
      noValidate
      className="relative bg-white rounded-[2rem] border border-sage/25 p-6 md:p-10 space-y-5 shadow-sm"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field id="name" label="Your Name" error={errors.name}>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            defaultValue={values.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={inputClass}
          />
        </Field>
        <Field id="business" label="Business Name" optional>
          <input
            type="text"
            id="business"
            name="business"
            autoComplete="organization"
            maxLength={160}
            defaultValue={values.business}
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field id="email" label="Email" error={errors.email}>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={254}
            defaultValue={values.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={inputClass}
          />
        </Field>
        <Field id="phone" label="Phone" optional error={errors.phone}>
          <input
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            maxLength={32}
            defaultValue={values.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
            className={inputClass}
          />
        </Field>
      </div>

      <Field id="message" label="What's going on?" optional>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={5000}
          defaultValue={values.message}
          placeholder="Tell us about your business and what you'd like to improve..."
          className={`${inputClass} resize-y min-h-[120px]`}
        />
      </Field>

      {/* Honeypot: hidden from people and assistive tech, often filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="company_site">Leave this field empty</label>
        <input
          type="text"
          id="company_site"
          name="company_site"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {state.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-800/20 bg-red-50 p-5"
        >
          <Icon
            name="CircleAlert"
            className="w-5 h-5 mt-0.5 flex-shrink-0 text-red-800"
          />
          <p className="font-body text-sm text-charcoal leading-relaxed">
            <strong className="font-semibold">
              Your message didn&apos;t go through.
            </strong>{" "}
            Nothing was sent, and your details are still filled in. Please try
            again, or reach Wes directly at{" "}
            <a
              href={siteConfig.phoneHref}
              className="font-semibold text-fox-green underline underline-offset-2"
            >
              {siteConfig.phone}
            </a>{" "}
            or{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-semibold text-fox-green underline underline-offset-2"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      )}

      {state.status === "invalid" && (
        <p role="alert" className="font-body text-sm text-red-800">
          Please fix the highlighted fields and try again.
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={pending}
        aria-disabled={pending}
        className="w-full sm:w-auto"
      >
        {pending && (
          <Icon name="LoaderCircle" className="w-5 h-5 animate-spin" strokeWidth={2} />
        )}
        {pending ? "Sending..." : "Start a Conversation"}
      </Button>
    </form>
  );
}
