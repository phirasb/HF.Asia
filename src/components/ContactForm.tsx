"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-navy/10 bg-cream p-8 text-center">
        <h3 className="font-display text-xl font-bold text-navy">Thanks for reaching out!</h3>
        <p className="mt-2 text-navy/70">
          We&apos;ve received your message and will get back to you within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-semibold text-navy">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-semibold text-navy">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="interest" className="text-sm font-semibold text-navy">
          I&apos;m interested in
        </label>
        <select
          id="interest"
          name="interest"
          className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
        >
          <option>Tandem flight</option>
          <option>Hike & Fly trip</option>
          <option>Course</option>
          <option>Gear / Apparel</option>
          <option>Something else</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
        />
      </div>

      <button
        type="submit"
        className="sunset-gradient mt-2 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
      >
        Send Message
      </button>
    </form>
  );
}
