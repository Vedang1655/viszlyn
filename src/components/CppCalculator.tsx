"use client";

import { useId, useState } from "react";
import type { CppCalculatorData } from "@/data/rankings/types";

const money = (cents: number) =>
  (cents / 100).toLocaleString("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 2,
  });

/** A monthly amount typed by the reader, in cents; undefined when it is empty or not an amount. */
function toCents(text: string): number | undefined {
  const clean = text.replace(/[$,\s]/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return undefined;
  const cents = Math.round(Number(clean) * 100);
  return cents > 0 && cents <= 1_000_000 ? cents : undefined;
}

/** Service Canada rule, in tenths of a percent: -0.6% for each month before 65, +0.7% for each month after. */
const factor = (months: number) => 1000 + (months < 0 ? 6 : 7) * months;

export function CppCalculator({ data }: { data: CppCalculatorData }) {
  const id = useId();
  const [basis, setBasis] = useState<"average" | "maximum" | "own">("average");
  const [own, setOwn] = useState("");
  const [age, setAge] = useState(60);
  const [extra, setExtra] = useState(0);

  const at65 =
    basis === "average" ? data.averageCents : basis === "maximum" ? data.maximumCents : toCents(own);
  const months = (age - 65) * 12 + (age === 70 ? 0 : extra);
  const monthly = at65 === undefined ? undefined : Math.round((at65 * factor(months)) / 1000);
  const change = Math.abs(factor(months) - 1000) / 10;

  const field =
    "mt-1 w-full rounded-lg border border-stone bg-white px-3 py-2.5 font-body text-base text-ink focus:outline-2 focus:outline-signal";
  const label = "block font-body text-sm font-semibold text-ink";

  return (
    <div id="calculator" className="scroll-mt-24 rounded-lg border border-signal/30 bg-signal/[0.05] p-5 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-basis`} className={label}>Monthly CPP at age 65</label>
          <select
            id={`${id}-basis`}
            value={basis}
            onChange={(e) => setBasis(e.target.value as "average" | "maximum" | "own")}
            className={field}
          >
            <option value="average">Average: {money(data.averageCents)}</option>
            <option value="maximum">Maximum: {money(data.maximumCents)}</option>
            <option value="own">My own amount</option>
          </select>
        </div>
        {basis === "own" && (
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-own`} className={label}>Your monthly amount at 65 ($)</label>
            <input
              id={`${id}-own`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="For example 1100"
              value={own}
              onChange={(e) => setOwn(e.target.value)}
              aria-invalid={own.trim() !== "" && at65 === undefined}
              className={field}
            />
            <p className="mt-1 font-body text-xs text-stone">
              You can find your estimate in your My Service Canada Account.
            </p>
          </div>
        )}
        <div>
          <label htmlFor={`${id}-age`} className={label}>Age when it starts</label>
          <select id={`${id}-age`} value={age} onChange={(e) => setAge(Number(e.target.value))} className={field}>
            {Array.from({ length: 11 }, (_, i) => 60 + i).map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-months`} className={label}>Months after that age</label>
          <select
            id={`${id}-months`}
            value={age === 70 ? 0 : extra}
            disabled={age === 70}
            onChange={(e) => setExtra(Number(e.target.value))}
            className={field}
          >
            {Array.from({ length: 12 }, (_, i) => i).map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      <div aria-live="polite" className="mt-5 rounded-lg bg-white p-4 md:p-5">
        {monthly === undefined ? (
          <p className="font-body text-base text-ink">Enter your monthly amount in dollars, for example 1100.</p>
        ) : (
          <>
            <p className="font-body text-sm text-stone">Your CPP each month, before tax</p>
            <p className="mt-1 font-body text-3xl font-bold text-ink tabular-nums">{money(monthly)}</p>
            <p className="mt-2 font-body text-base text-ink">
              {months === 0
                ? "This is the standard amount at 65."
                : `${change.toFixed(1)}% ${months < 0 ? "less" : "more"} than at 65, for life.`}{" "}
              That is {money(monthly * 12)} a year.
            </p>
          </>
        )}
        <a
          href={data.officialHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block font-body text-sm text-signal underline underline-offset-2"
        >
          How starting age changes your CPP (Canada.ca)
        </a>
      </div>

      <p className="mt-3 font-body text-xs text-stone">{data.footnote}</p>
    </div>
  );
}
