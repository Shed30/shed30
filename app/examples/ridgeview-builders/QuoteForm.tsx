"use client";

import { useState } from "react";

const FIELD =
  "w-full rounded-md border border-[#D5D0C6] bg-white px-3.5 py-3 text-[16px] text-[#1B1E21] outline-none focus:border-[#F26B1D] focus:ring-2 focus:ring-[#F26B1D]/25";
const LABEL = "mb-1.5 block text-[14px] font-bold text-[#1B1E21]";

// A working-looking quote form. As this is a sample site, nothing is sent.
export default function QuoteForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div role="status" className="rounded-lg border-2 border-[#F26B1D] bg-white p-8 text-center">
        <p className="m-0 font-display text-[24px] font-extrabold text-[#1B1E21]">Thanks, we&apos;ve got it.</p>
        <p className="m-0 mt-2 text-[#4A4F54]">
          On a real site this would go straight to the builder&apos;s inbox. This is a Shed30 sample, so nothing was
          sent.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-5 cursor-pointer rounded-md border border-[#1B1E21] bg-transparent px-4 py-2 font-bold text-[#1B1E21]"
        >
          Fill it in again
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-4 rounded-lg bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)] md:grid-cols-2 md:p-8"
    >
      <div>
        <label htmlFor="rv-name" className={LABEL}>
          Your name
        </label>
        <input id="rv-name" name="name" required autoComplete="name" className={FIELD} />
      </div>
      <div>
        <label htmlFor="rv-phone" className={LABEL}>
          Phone
        </label>
        <input id="rv-phone" name="phone" type="tel" autoComplete="tel" className={FIELD} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="rv-email" className={LABEL}>
          Email
        </label>
        <input id="rv-email" name="email" type="email" required autoComplete="email" className={FIELD} />
      </div>
      <div>
        <label htmlFor="rv-type" className={LABEL}>
          Type of job
        </label>
        <select id="rv-type" name="type" className={FIELD} defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          <option>New build</option>
          <option>Renovation</option>
          <option>Extension</option>
          <option>Deck or outdoor</option>
          <option>Commercial fit-out</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="rv-budget" className={LABEL}>
          Rough budget
        </label>
        <select id="rv-budget" name="budget" className={FIELD} defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          <option>Under $50k</option>
          <option>$50k to $150k</option>
          <option>$150k to $400k</option>
          <option>Over $400k</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="rv-message" className={LABEL}>
          Tell us about the job
        </label>
        <textarea id="rv-message" name="message" rows={4} className={FIELD} placeholder="Where is it, what do you want done, and when would you like to start?" />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="rv-photos" className={LABEL}>
          Photos or plans <span className="font-normal text-[#6B7075]">(optional)</span>
        </label>
        <input
          id="rv-photos"
          name="photos"
          type="file"
          multiple
          accept="image/*,.pdf"
          className="block w-full text-[15px] text-[#4A4F54] file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#1B1E21] file:px-4 file:py-2.5 file:font-bold file:text-white"
        />
      </div>
      <div className="flex flex-wrap items-center gap-4 md:col-span-2">
        <button
          type="submit"
          className="cursor-pointer rounded-md border-0 bg-[#F26B1D] px-7 py-3.5 text-[17px] font-bold text-white hover:bg-[#D95A10]"
        >
          Send my quote request →
        </button>
        <span className="text-[14px] text-[#6B7075]">We reply within two working days.</span>
      </div>
    </form>
  );
}
