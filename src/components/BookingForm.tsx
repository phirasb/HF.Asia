"use client";

import { FormEvent, useMemo, useState } from "react";
import { parsePrice, formatCurrency } from "@/lib/currency";

export type BookableType = "hike-fly" | "tandem" | "course";

export type BookableOption = {
  type: BookableType;
  slug: string;
  title: string;
  meta: string;
  price: string;
};

const typeLabels: Record<BookableType, string> = {
  "hike-fly": "Hike & Fly Trip",
  tandem: "Tandem Flight",
  course: "Course",
};

function optionKey(o: Pick<BookableOption, "type" | "slug">) {
  return `${o.type}:${o.slug}`;
}

export default function BookingForm({
  options,
  preselected,
}: {
  options: BookableOption[];
  preselected: BookableOption | null;
}) {
  const [selectedKey, setSelectedKey] = useState(preselected ? optionKey(preselected) : "");
  const [participants, setParticipants] = useState(1);
  const [reference, setReference] = useState<string | null>(null);

  const selected = useMemo(
    () => options.find((o) => optionKey(o) === selectedKey) ?? null,
    [options, selectedKey]
  );

  const estimatedTotal = selected ? parsePrice(selected.price) * participants : 0;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setReference(`HFA-BK-${Math.floor(100000 + Math.random() * 900000)}`);
  }

  if (reference) {
    return (
      <div className="rounded-2xl border border-navy/10 bg-cream p-8 text-center">
        <h3 className="font-display text-xl font-bold text-navy">Booking request received!</h3>
        <p className="mt-2 text-navy/70">
          Reference <span className="font-semibold text-magenta">{reference}</span>. Our team will
          email you within 1–2 business days to confirm availability and arrange payment.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
      <div className="flex flex-col gap-4 lg:col-span-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="item" className="text-sm font-semibold text-navy">
            What would you like to book?
          </label>
          <select
            id="item"
            required
            value={selectedKey}
            onChange={(e) => setSelectedKey(e.target.value)}
            className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
          >
            <option value="" disabled>
              Select an option
            </option>
            {(["hike-fly", "tandem", "course"] as const).map((type) => (
              <optgroup key={type} label={typeLabels[type]}>
                {options
                  .filter((o) => o.type === type)
                  .map((o) => (
                    <option key={optionKey(o)} value={optionKey(o)}>
                      {o.title} — {o.price}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-semibold text-navy">
              Full name
            </label>
            <input
              id="name"
              name="name"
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

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="date" className="text-sm font-semibold text-navy">
              Preferred date
            </label>
            <input
              id="date"
              name="date"
              type="date"
              required
              className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="participants" className="text-sm font-semibold text-navy">
              Participants
            </label>
            <input
              id="participants"
              name="participants"
              type="number"
              min={1}
              max={12}
              value={participants}
              onChange={(e) => setParticipants(Math.max(1, Number(e.target.value) || 1))}
              className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="notes" className="text-sm font-semibold text-navy">
            Notes (experience level, dietary needs, etc.)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
          />
        </div>

        <button
          type="submit"
          className="sunset-gradient mt-2 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          Request Booking
        </button>
      </div>

      <aside className="flex h-fit flex-col gap-3 rounded-2xl border border-navy/10 p-6 shadow-sm">
        <h3 className="font-display font-bold text-navy">Booking summary</h3>
        {selected ? (
          <>
            <p className="text-sm font-semibold text-navy">{selected.title}</p>
            <p className="text-xs text-navy/60">{selected.meta}</p>
            <div className="flex items-center justify-between border-t border-navy/10 pt-3 text-sm">
              <span className="text-navy/70">Price</span>
              <span className="font-semibold text-navy">{selected.price} / person</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-navy/70">Participants</span>
              <span className="font-semibold text-navy">{participants}</span>
            </div>
            <div className="flex items-center justify-between border-t border-navy/10 pt-3 text-base">
              <span className="font-semibold text-navy">Estimated total</span>
              <span className="font-bold text-magenta">{formatCurrency(estimatedTotal)}</span>
            </div>
          </>
        ) : (
          <p className="text-sm text-navy/60">Choose a trip, tandem flight, or course to see pricing.</p>
        )}
        <p className="text-xs text-navy/50">
          This is a booking request, not a payment. We confirm availability before charging.
        </p>
      </aside>
    </form>
  );
}
