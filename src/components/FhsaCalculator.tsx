"use client";

import { useId, useState } from "react";
import type { FhsaCalculatorData } from "@/data/rankings/types";

const FIRST_YEAR = 2023;
const YEARLY = 800_000; // $8,000 in cents
const LIFETIME = 4_000_000; // $40,000 in cents

const money = (cents: number) =>
  (cents / 100).toLocaleString("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  });

/** Dollars typed by the reader, in cents. Empty counts as 0; anything that is not an amount gives undefined. */
function toCents(text: string): number | undefined {
  const clean = text.replace(/[$,\s]/g, "");
  if (clean === "") return 0;
  const n = Number(clean);
  return Number.isFinite(n) && n >= 0 && n <= 1_000_000 ? Math.round(n * 100) : undefined;
}

export function FhsaCalculator({ data }: { data: FhsaCalculatorData }) {
  const id = useId();
  const [opened, setOpened] = useState(data.year - 1);
  const [amounts, setAmounts] = useState<Record<number, string>>({});

  const openYears = Array.from({ length: data.year - FIRST_YEAR + 1 }, (_, i) => data.year - i);
  const pastYears = Array.from({ length: data.year - opened }, (_, i) => opened + i);
  const paid = pastYears.map((y) => toCents(amounts[y] ?? ""));
  const valid = paid.every((p) => p !== undefined);

  // CRA method: unused room carries over, but never more than $8,000, and the total can't pass $40,000.
  let carry = 0;
  let sum = 0;
  let overYear: number | undefined;
  if (valid) {
    pastYears.forEach((y, i) => {
      const p = paid[i] as number;
      if (overYear === undefined && p > Math.min(YEARLY + carry, LIFETIME - sum)) overYear = y;
      carry = Math.min(YEARLY, Math.max(0, YEARLY + carry - p));
      sum += p;
    });
  }
  const room = Math.min(YEARLY + carry, LIFETIME - sum);

  const field =
    "mt-1 w-full rounded-lg border border-stone bg-white px-3 py-2.5 font-body text-base text-ink focus:outline-2 focus:outline-signal";
  const label = "block font-body text-sm font-semibold text-ink";

  return (
    <div id="calculator" className="scroll-mt-24 rounded-lg border border-signal/30 bg-signal/[0.05] p-5 md:p-6">
      <label htmlFor={`${id}-open`} className={label}>
        When did you open your first FHSA?
      </label>
      <select
        id={`${id}-open`}
        value={opened}
        onChange={(e) => setOpened(Number(e.target.value))}
        className={field}
      >
        {openYears.map((y) => (
          <option key={y} value={y}>
            {y === data.year ? `${y}, or not opened yet` : y}
          </option>
        ))}
      </select>

      {pastYears.length > 0 && (
        <fieldset className="mt-4">
          <legend className={label}>How much did you put in each year? Include money moved from an RRSP.</legend>
          <div className="mt-1 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {pastYears.map((y, i) => (
              <div key={y}>
                <label htmlFor={`${id}-${y}`} className="font-body text-sm text-ink-soft">
                  In {y} ($)
                </label>
                <input
                  id={`${id}-${y}`}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="0"
                  value={amounts[y] ?? ""}
                  onChange={(e) => setAmounts({ ...amounts, [y]: e.target.value })}
                  aria-invalid={paid[i] === undefined}
                  className={field}
                />
              </div>
            ))}
          </div>
        </fieldset>
      )}

      <div aria-live="polite" className="mt-5 rounded-lg bg-white p-4 md:p-5">
        {!valid ? (
          <p className="font-body text-base text-ink">Enter amounts in dollars, for example 5000.</p>
        ) : overYear !== undefined ? (
          <>
            <p className="font-body text-lg font-bold text-ink">You may have put in too much in {overYear}.</p>
            <p className="mt-2 font-body text-base text-ink">
              Check your own records first. The CRA charges a tax of 1% a month on extra money in an FHSA. This
              calculator can&apos;t work out your room after an extra amount.
            </p>
          </>
        ) : (
          <>
            <p className="font-body text-sm text-stone">The most you can put in during {data.year}</p>
            <p className="mt-1 font-body text-3xl font-bold text-ink tabular-nums">{money(room)}</p>
            <p className="mt-2 font-body text-base text-ink">
              {opened === data.year
                ? `Your room starts at $8,000 in the year you open your first FHSA.`
                : LIFETIME - sum <= YEARLY + carry
                  ? `This is what is left of your $40,000 lifetime limit.`
                  : `$8,000 for ${data.year}, plus ${money(carry)} carried over from earlier years.`}
            </p>
            {sum > 0 && (
              <p className="mt-1 font-body text-sm text-ink-soft">
                You have put in {money(sum)} of your $40,000 lifetime limit so far.
              </p>
            )}
          </>
        )}
        <a
          href={data.officialHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block font-body text-sm text-signal underline underline-offset-2"
        >
          How the CRA calculates it
        </a>
      </div>

      <p className="mt-3 font-body text-xs text-stone">{data.footnote}</p>
    </div>
  );
}
