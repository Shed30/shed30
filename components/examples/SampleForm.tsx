"use client";

import { useState } from "react";

// A working-looking form for the sample sites. Nothing is sent.

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "date" | "password";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  half?: boolean; // sits beside the next half field on wider screens
};

export type FormStyle = {
  form: string;
  label: string;
  field: string;
  button: string;
  success: string;
};

export default function SampleForm({
  id,
  fields,
  submit,
  style,
  successTitle = "Thanks, we've got it.",
  note,
}: {
  id: string;
  fields: Field[];
  submit: string;
  style: FormStyle;
  successTitle?: string;
  note?: string;
}) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div role="status" className={style.success}>
        <p className="m-0 text-[22px] font-bold">{successTitle}</p>
        <p className="m-0 mt-2 opacity-80">This is a Shed30 sample site, so nothing was sent. On a real site it would go straight to the business.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-4 cursor-pointer border-0 bg-transparent p-0 font-bold underline" style={{ color: "inherit" }}>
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
      className={`grid gap-4 sm:grid-cols-2 ${style.form}`}
    >
      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        return (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            <label htmlFor={fid} className={`mb-1.5 block ${style.label}`}>
              {f.label}
              {f.required && <span aria-hidden="true"> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea id={fid} name={f.name} rows={4} required={f.required} placeholder={f.placeholder} className={style.field} />
            ) : f.type === "select" ? (
              <select id={fid} name={f.name} required={f.required} defaultValue="" className={style.field}>
                <option value="" disabled>
                  {f.placeholder ?? "Choose one"}
                </option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                id={fid}
                name={f.name}
                type={f.type ?? "text"}
                required={f.required}
                placeholder={f.placeholder}
                autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : f.name === "name" ? "name" : "off"}
                className={style.field}
              />
            )}
          </div>
        );
      })}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className={`cursor-pointer border-0 ${style.button}`}>
          {submit}
        </button>
        {note && <span className="text-[14px] opacity-70">{note}</span>}
      </div>
    </form>
  );
}
