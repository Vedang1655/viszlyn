"use client";

import { useId, useState } from "react";
import type { IndiaSpendingCalculatorData } from "@/data/rankings/types";

const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** Whole rupees typed by the reader; undefined when empty or not an amount. */
function toAmount(text: string): number | undefined {
  const clean = text.replace(/[₹,\s]/g, "");
  if (clean === "") return undefined;
  const n = Number(clean);
  return Number.isFinite(n) && n > 0 && n <= 100_000_000 ? n : undefined;
}

export function IndiaSpendingCalculator({ data }: { data: IndiaSpendingCalculatorData }) {
  const id = useId();
  const [name, setName] = useState(data.defaultPlace);
  const [area, setArea] = useState<"city" | "village">("city");
  const [people, setPeople] = useState(4);
  const [spend, setSpend] = useState("");

  const place = data.places.find((p) => p.name === name) ?? data.places[0];
  const average = place[area];
  const india = data.india[area];
  const typed = toAmount(spend);
  const invalid = spend.trim() !== "" && typed === undefined;
  const perPerson = typed === undefined ? undefined : typed / people;
  const diff = perPerson === undefined ? 0 : Math.round((perPerson / average - 1) * 100);

  const field =
    "mt-1 w-full rounded-lg border border-stone bg-white px-3 py-2.5 font-body text-base text-ink focus:outline-2 focus:outline-signal";
  const label = "block font-body text-sm font-semibold text-ink";

  return (
    <div id="calculator" className="scroll-mt-24 rounded-lg border border-signal/30 bg-signal/[0.05] p-5 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-place`} className={label}>State or union territory</label>
          <select id={`${id}-place`} value={name} onChange={(e) => setName(e.target.value)} className={field}>
            {data.places.map((p) => (
              <option key={p.name} value={p.name}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-area`} className={label}>City or village</label>
          <select
            id={`${id}-area`}
            value={area}
            onChange={(e) => setArea(e.target.value === "village" ? "village" : "city")}
            className={field}
          >
            <option value="city">City or town</option>
            <option value="village">Village</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-people`} className={label}>People in your home</label>
          <select id={`${id}-people`} value={people} onChange={(e) => setPeople(Number(e.target.value))} className={field}>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-spend`} className={label}>What your home spends in a month (₹)</label>
          <input
            id={`${id}-spend`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="For example 40000"
            value={spend}
            onChange={(e) => setSpend(e.target.value)}
            aria-invalid={invalid}
            className={field}
          />
        </div>
      </div>

      <div aria-live="polite" className="mt-5 rounded-lg bg-white p-4 md:p-5">
        <p className="font-body text-sm text-stone">
          Average in {area === "city" ? "cities and towns" : "villages"}, {place.name}, 2023-24
        </p>
        <p className="mt-1 font-body text-3xl font-bold text-ink tabular-nums">{rupees(average)}</p>
        <p className="mt-1 font-body text-sm text-ink-soft">
          per person each month. India average: {rupees(india)}.
        </p>
        {invalid && <p className="mt-3 font-body text-base text-ink">Enter an amount in rupees, for example 40000.</p>}
        {perPerson !== undefined && (
          <p className="mt-3 font-body text-base text-ink">
            Your home spends <strong>{rupees(perPerson)}</strong> per person.{" "}
            {diff === 0
              ? "That is about the same as the average."
              : `That is ${Math.abs(diff).toLocaleString("en-IN")}% ${diff > 0 ? "more" : "less"} than the average.`}
          </p>
        )}
      </div>

      <p className="mt-3 font-body text-xs text-stone">{data.footnote}</p>
    </div>
  );
}
