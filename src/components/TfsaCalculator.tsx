"use client";

import { useId, useState } from "react";
import type { TfsaCalculatorData } from "@/data/rankings/types";

const FIRST_YEAR = 2009;
const MAX_AMOUNT = 10_000_000;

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
  return Number.isFinite(n) && n >= 0 && n <= MAX_AMOUNT ? Math.round(n * 100) : undefined;
}

export function TfsaCalculator({ data }: { data: TfsaCalculatorData }) {
  const id = useId();
  const lastYear = FIRST_YEAR + data.limits.length - 1;
  const [birth, setBirth] = useState(data.defaultBirthYear);
  const [arrival, setArrival] = useState(0);
  const [putIn, setPutIn] = useState("");
  const [takenOut, setTakenOut] = useState("");

  const oldest = FIRST_YEAR - 18;
  const birthYears = Array.from({ length: lastYear - 18 - oldest + 1 }, (_, i) => lastYear - 18 - i);
  const firstAdultYear = Math.max(FIRST_YEAR, birth + 18);
  const arrivalYears = Array.from({ length: lastYear - firstAdultYear }, (_, i) => lastYear - i);
  const start = Math.max(firstAdultYear, arrival);

  const total = data.limits.slice(start - FIRST_YEAR).reduce((a, b) => a + b, 0) * 100;
  const contributed = toCents(putIn);
  const withdrawn = toCents(takenOut);
  const valid = contributed !== undefined && withdrawn !== undefined;
  const room = valid ? total - contributed + withdrawn : 0;
  const used = valid && (contributed > 0 || withdrawn > 0);

  const field =
    "mt-1 w-full rounded-lg border border-stone bg-white px-3 py-2.5 font-body text-base text-ink focus:outline-2 focus:outline-signal";
  const label = "block font-body text-sm font-semibold text-ink";

  return (
    <div id="calculator" className="scroll-mt-24 rounded-lg border border-signal/30 bg-signal/[0.05] p-5 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-birth`} className={label}>
            Year you were born
          </label>
          <select
            id={`${id}-birth`}
            value={birth}
            onChange={(e) => {
              setBirth(Number(e.target.value));
              setArrival(0);
            }}
            className={field}
          >
            {birthYears.map((y) => (
              <option key={y} value={y}>
                {y === oldest ? `${y} or earlier` : y}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-arrival`} className={label}>
            When you became a resident of Canada
          </label>
          <select
            id={`${id}-arrival`}
            value={arrival}
            onChange={(e) => setArrival(Number(e.target.value))}
            className={field}
          >
            <option value={0}>In {firstAdultYear} or earlier</option>
            {arrivalYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-in`} className={label}>
            All you have ever put in ($)
          </label>
          <input
            id={`${id}-in`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0"
            value={putIn}
            onChange={(e) => setPutIn(e.target.value)}
            aria-invalid={contributed === undefined}
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${id}-out`} className={label}>
            All you took out by Dec 31, {lastYear - 1} ($)
          </label>
          <input
            id={`${id}-out`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0"
            value={takenOut}
            onChange={(e) => setTakenOut(e.target.value)}
            aria-invalid={withdrawn === undefined}
            className={field}
          />
        </div>
      </div>

      <div aria-live="polite" className="mt-5 rounded-lg bg-white p-4 md:p-5">
        {!valid ? (
          <p className="font-body text-base text-ink">Enter amounts in dollars, for example 5000.</p>
        ) : room < 0 ? (
          <>
            <p className="font-body text-lg font-bold text-ink">
              You may have put in {money(-room)} too much.
            </p>
            <p className="mt-2 font-body text-base text-ink">
              Check your own records first. The CRA charges a tax of 1% a month on extra money for as long as it stays
              in your TFSA.
            </p>
          </>
        ) : (
          <>
            <p className="font-body text-sm text-stone">Your TFSA room from January 1, {lastYear}</p>
            <p className="mt-1 font-body text-3xl font-bold text-ink tabular-nums">{money(room)}</p>
            <p className="mt-2 font-body text-base text-ink">
              {used
                ? `${money(total)} in yearly limits since ${start}, minus ${money(contributed)} put in, plus ${money(withdrawn)} taken out.`
                : `This adds up every yearly limit from ${start} to ${lastYear}, if you have never put money in.`}
            </p>
            {birth + 18 === lastYear && (
              <p className="mt-2 font-body text-sm text-ink-soft">
                You can use it once you turn 18 in {lastYear}. In some provinces and territories, you must be 19 to open
                a TFSA, but you keep the room.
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
