"use client";

import { useState } from "react";
import Image from "next/image";
import { calendars } from "@/data/events";
import ArrowIcon from "@/assets/icons/arrow.svg";
import PlayFilledIcon from "@/assets/icons/play-filled.svg";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

const statusStyles: { [status: string]: string } = {
  "Race day": "bg-live-red text-white",
  "Show day": "bg-live-red text-white",
  "Watch live": "bg-live-red px-6 text-white",
  "Next race": "border border-[#4a86cf] bg-brand-blue text-white",
  Upcoming: "border border-line text-white/85",
  Finished: "border border-dashed border-line text-muted",
  Racecard: "border border-line text-white",
  "Coming soon": "border border-line text-muted",
};

const liveStatuses = ["Race day", "Show day", "Watch live"];
const statusesWithoutDot = ["Watch live", "Racecard", "Coming soon"];

export default function EventsCalendar() {
  const [sportIndex, setSportIndex] = useState(0);
  const [showPassed, setShowPassed] = useState(false);
  const [country, setCountry] = useState("");

  const calendar = calendars[sportIndex];
  const events = showPassed && calendar.passed ? calendar.passed : calendar.upcoming;
  const rows = country ? events.filter((event) => event.country === country) : events;
  const countries = [...new Set(events.map((event) => event.country))];

  function selectSport(index: number) {
    setSportIndex(index);
    setShowPassed(false);
    setCountry("");
  }

  function selectTab(passed: boolean) {
    setShowPassed(passed);
    setCountry("");
  }

  return (
    <section aria-labelledby="events-heading" className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <div className="flex items-center gap-3">
            <h2
              id="events-heading"
              className="border-l-[3px] border-brand-blue pl-3.5 font-display text-2xl font-black uppercase leading-none"
            >
              Events calendar
            </h2>
            <span className="rounded border border-line bg-surface px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/85">
              2026 / 27 season
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {calendars?.map((item, index) => (
              <button
                key={item?.sport}
                type="button"
                aria-pressed={index === sportIndex}
                onClick={() => selectSport(index)}
                className={`h-[30px] rounded px-3.5 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors ${index === sportIndex ? "bg-white text-bg" : "border border-line bg-surface text-white/80 hover:text-white"} ${focusRing}`}
              >
                {item?.sport}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-lg border border-line bg-[#0b101a]">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex flex-wrap gap-2">
              {calendar?.passed && (
                <>
                  <TabButton
                    label="Upcoming"
                    count={calendar?.upcomingCount}
                    active={!showPassed}
                    onClick={() => selectTab(false)}
                  />
                  <TabButton
                    label="Passed"
                    count={calendar?.passedCount}
                    active={showPassed}
                    onClick={() => selectTab(true)}
                  />
                </>
              )}
              {calendar.videosLabel && (
                <a
                  href={calendar?.videosHref ?? "#"}
                  className={`flex h-[30px] items-center gap-2.5 rounded-md border border-line pl-1.5 pr-3 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:border-live-red ${focusRing}`}
                >
                  <span className="flex size-5 items-center justify-center rounded-full bg-live-red">
                    <PlayFilledIcon className="ml-px size-2.5" aria-hidden="true" />
                  </span>
                  {calendar?.videosLabel}
                </a>
              )}
            </div>

            {calendar?.countryFilter && (
              <div className="flex items-center gap-3">
                <label
                  htmlFor="events-country"
                  className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
                >
                  Country
                </label>
                <div className="relative">
                  <select
                    id="events-country"
                    value={country}
                    onChange={(event) => setCountry(event.target.value)}
                    className={`h-[30px] w-[196px] appearance-none rounded-md border border-line bg-bg pl-3 pr-8 text-[13px] ${focusRing}`}
                  >
                    <option value="">All countries</option>
                    {countries?.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="pointer-events-none absolute right-3 top-1/2 size-3 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            )}
          </div>

          <ul className="border-t border-line lg:hidden">
            {rows?.map((event) => (
              <li
                key={event?.round + event?.name}
                className={`border-b border-line px-4 py-3.5 last:border-b-0 ${rowStyle(event?.status)}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#4a86cf]">{event?.round}</span>
                  <StatusBadge status={event?.status} />
                </div>
                <div className="mt-2.5 flex items-start gap-3">
                  <EventMarker flag={event?.flag} dot={event?.dot} />
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold">{event?.name}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{event?.location}</p>
                    <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                      <dt className="sr-only">{calendar.columns[2]}</dt>
                      <dd className="font-semibold">{event?.date}</dd>
                      <dt className="sr-only">{calendar.columns[3]}</dt>
                      <dd className="text-white/80">{event?.category}</dd>
                    </dl>
                  </div>
                </div>
              </li>
            ))}
            {rows.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted">No events to show.</li>}
          </ul>

          <table className="hidden w-full text-left lg:table">
            <thead className="border-y border-line bg-bg/40 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
              <tr>
                <th scope="col" className="w-[75px] py-3 pl-4 font-semibold">
                  {calendar?.columns[0]}
                </th>
                <th scope="col" className="py-3 font-semibold">
                  {calendar?.columns[1]}
                </th>
                <th scope="col" className="w-[145px] py-3 font-semibold">
                  {calendar?.columns[2]}
                </th>
                <th scope="col" className="w-[215px] py-3 font-semibold">
                  {calendar?.columns[3]}
                </th>
                <th scope="col" className="w-[130px] py-3 pr-4 text-right font-semibold">
                  {calendar?.columns[4]}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((event) => (
                <tr
                  key={event?.round + event?.name}
                  className={`border-b border-line last:border-b-0 ${rowStyle(event?.status)}`}
                >
                  <td className="py-3 pl-4 text-xs font-bold text-[#4a86cf]">{event?.round}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <EventMarker flag={event?.flag} dot={event?.dot} />
                      <div>
                        <p className="text-[13px] font-semibold">{event?.name}</p>
                        <p className="mt-0.5 text-[11px] text-muted">{event?.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-xs font-semibold">{event?.date}</td>
                  <td className="py-3 text-xs text-white/80">{event?.category}</td>
                  <td className="py-3 pr-4 text-right">
                    <StatusBadge status={event?.status} />
                  </td>
                </tr>
              ))}
              {rows?.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-muted">
                    No events to show.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {calendar?.moreLabel && (
            <a
              href="#"
              className={`flex items-center justify-between border-t border-line px-4 py-3.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#4a86cf] hover:text-white ${focusRing}`}
            >
              {calendar?.moreLabel}
              <ArrowIcon className="size-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

function rowStyle(status: string) {
  if (status === "Next race") return "bg-[#12203a] shadow-[inset_3px_0_0_var(--color-brand-blue)]";
  if (liveStatuses.includes(status)) return "bg-[#150e17]";
  return "";
}

function TabButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count?: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex h-[30px] items-center gap-3 rounded-md px-3.5 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors ${active ? "border border-[#4a86cf] bg-brand-blue" : "border border-line text-white/80 hover:text-white"} ${focusRing}`}
    >
      {label}
      <span className={`rounded px-1.5 py-0.5 text-[9px] ${active ? "bg-white/20" : "text-muted"}`}>
        {count}
      </span>
    </button>
  );
}

function EventMarker({ flag, dot }: { flag?: string; dot?: string }) {
  if (flag) {
    return (
      <Image
        src={`/flags/${flag}.svg`}
        alt=""
        width={22}
        height={16}
        className="h-4 w-[22px] shrink-0 rounded-sm object-cover"
      />
    );
  }

  return (
    <span className="flex h-4 w-[22px] shrink-0 items-center justify-center" aria-hidden="true">
      <span className="size-2 rounded-full" style={{ backgroundColor: dot }} />
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded px-2.5 text-[9px] font-bold uppercase tracking-[0.15em] ${statusStyles[status]}`}
    >
      {!statusesWithoutDot.includes(status) && <span className="size-1 rounded-full bg-current" aria-hidden="true" />}
      {status}
    </span>
  );
}
