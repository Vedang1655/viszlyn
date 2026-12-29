"use client";

import { useId, useState } from "react";
import type { RentCalculatorData } from "@/data/rankings/types";

const money = (cents: number) =>
  (cents / 100).toLocaleString("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "narrowSymbol",
  });

const MAX_RENT = 50000;

export function RentCalculator({ data }: { data: RentCalculatorData }) {
  const id = useId();
  const [rent, setRent] = useState(String(data.defaultRent));
  const [placeName, setPlaceName] = useState(data.defaultPlace);
  const [exempt, setExempt] = useState(false);

  const place = data.places.find((p) => p.name === placeName) ?? data.places[0];
  const amount = Number(rent.replace(/[$,\s]/g, ""));
  const valid = Number.isFinite(amount) && amount > 0 && amount <= MAX_RENT;
  const rentCents = Math.round(amount * 100);
  const overThreshold = valid && place.exemptFromRent !== undefined && amount >= place.exemptFromRent;

  // Whole-number maths (limit in tenths of a percent), rounded down to the cent so the result never goes over the limit.
  const increase =
    valid && place.limit !== undefined
      ? Math.floor((rentCents * Math.round(place.limit * 10)) / 1000)
      : undefined;

  const field =
    "mt-1 w-full rounded-lg border border-stone bg-white px-3 py-2.5 font-body text-base text-ink focus:outline-2 focus:outline-signal";
  const label = "block font-body text-sm font-semibold text-ink";

  return (
    <div id="calculator" className="scroll-mt-24 rounded-lg border border-signal/30 bg-signal/[0.05] p-5 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-place`} className={label}>
            Province or territory
          </label>
          <select
            id={`${id}-place`}
            value={place.name}
            onChange={(e) => {
              setPlaceName(e.target.value);
              setExempt(false);
            }}
            className={field}
          >
            {data.places.map((p) => (
              <option key={p.name}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-rent`} className={label}>
            Your rent now, per month ($)
          </label>
          <input
            id={`${id}-rent`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={rent}
            onChange={(e) => setRent(e.target.value)}
            aria-invalid={!valid}
            className={field}
          />
        </div>
      </div>

      {place.exemptQuestion && (
        <label className="mt-4 flex items-start gap-3 font-body text-sm text-ink">
          <input
            type="checkbox"
            checked={exempt}
            onChange={(e) => setExempt(e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-signal"
          />
          {place.exemptQuestion}
        </label>
      )}

      <div aria-live="polite" className="mt-5 rounded-lg bg-white p-4 md:p-5">
        {!valid ? (
          <p className="font-body text-base text-ink">Enter your monthly rent, for example 1800.</p>
        ) : place.limit === undefined || increase === undefined ? (
          <p className="font-body text-lg font-bold text-ink">{place.noLimitTitle}</p>
        ) : exempt || overThreshold ? (
          <p className="font-body text-lg font-bold text-ink">
            {overThreshold ? place.exemptRentText : "The limit usually does not cover your home."}
          </p>
        ) : (
          <>
            <p className="font-body text-sm text-stone">
              The most your rent can usually go up in 2027 ({place.limit}%)
            </p>
            <p className="mt-1 font-body text-3xl font-bold text-ink tabular-nums">
              +{money(increase)} <span className="text-base font-semibold">a month</span>
            </p>
            <p className="mt-2 font-body text-base text-ink">
              New rent: up to <strong>{money(rentCents + increase)}</strong> a month. That is{" "}
              {money(increase * 12)} more over 12 months.
            </p>
          </>
        )}
        <p className="mt-3 font-body text-sm text-ink-soft">{place.note}</p>
        <a
          href={place.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block font-body text-sm text-signal underline underline-offset-2"
        >
          Official page for {place.name}
        </a>
      </div>

      <p className="mt-3 font-body text-xs text-stone">{data.footnote}</p>
    </div>
  );
}
