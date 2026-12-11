"use client";

import { useState } from "react";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function RaceAlertsForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim();

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Thanks, you're on the list.");
      event.currentTarget.reset();
    } else {
      setMessage("Please enter a valid email address.");
    }
  }

  // noValidate so our own message is shown instead of the browser's bubble
  return (
    <form onSubmit={handleSubmit} noValidate className="mt-3">
      <label
        htmlFor="race-alerts-email"
        className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
      >
        Email address
      </label>
      <div className="mt-2 flex gap-1.5">
        <input
          id="race-alerts-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          className={`h-9 min-w-0 flex-1 rounded border border-line bg-bg px-3 text-sm placeholder:text-muted/70 ${focusRing}`}
        />
        <button
          type="submit"
          className={`h-9 rounded bg-brand-blue px-5 text-xs font-bold uppercase tracking-[0.1em] transition-colors hover:bg-[#2a5f9e] ${focusRing}`}
        >
          Join
        </button>
      </div>
      <p aria-live="polite" className="mt-2 min-h-5 text-xs text-white/80">
        {message}
      </p>
    </form>
  );
}
