"use client";

import { useState } from "react";
import Button from "./Button";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-[2rem] border border-sage/25 p-10 md:p-12 text-center">
        <p className="font-script text-3xl text-gold mb-4">Thanks for reaching out.</p>
        <h3 className="font-display text-2xl text-fox-green mb-3">
          Wes will be in touch.
        </h3>
        <p className="text-charcoal-light font-body">
          No automated follow-up sequence—just a real response.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full px-5 py-4 border-2 border-sage/30 rounded-2xl bg-cream/40 font-body focus:outline-none focus:border-fox-green/50 focus:ring-0 transition-colors placeholder:text-charcoal-light/50";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-[2rem] border border-sage/25 p-6 md:p-10 space-y-5 shadow-sm"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block font-sans text-xs font-bold uppercase tracking-wider text-fox-green mb-2">
            Your Name
          </label>
          <input type="text" id="name" name="name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="business" className="block font-sans text-xs font-bold uppercase tracking-wider text-fox-green mb-2">
            Business Name
          </label>
          <input type="text" id="business" name="business" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block font-sans text-xs font-bold uppercase tracking-wider text-fox-green mb-2">
            Email
          </label>
          <input type="email" id="email" name="email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="block font-sans text-xs font-bold uppercase tracking-wider text-fox-green mb-2">
            Phone
          </label>
          <input type="tel" id="phone" name="phone" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block font-sans text-xs font-bold uppercase tracking-wider text-fox-green mb-2">
          What&apos;s going on?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your business and what you'd like to improve..."
          className={`${inputClass} resize-y min-h-[120px]`}
        />
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Send Message
      </Button>
    </form>
  );
}
