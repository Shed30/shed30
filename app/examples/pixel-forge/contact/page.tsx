import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { CONTACT } from "../data";
import { FORM, Glow } from "../ui";

export const metadata: Metadata = { title: "Get a Quote" };

export default function PixelForgeContact() {
  const rows: [LineIconName, string][] = [
    ["mail", CONTACT.email],
    ["phone", CONTACT.phone],
    ["pin", CONTACT.place],
  ];
  return (
    <>
      <section className="bg-[radial-gradient(ellipse_at_top_left,#3B1A6E_0%,#0E0B1F_60%)]">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
          <div>
            <h1 className="m-0 font-display text-[44px] font-extrabold tracking-tight md:text-[60px]">Let&apos;s make something</h1>
            <p className="mt-4 mb-0 max-w-[460px] text-[18px] leading-relaxed text-white/80">
              Tell us about your project, your audience and your timeframe. We&apos;ll come back with ideas and a quote within two
              working days.
            </p>
            <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[17px]">
              {rows.map(([icon, t]) => (
                <li key={icon} className="flex items-center gap-4">
                  <LineIcon name={icon} size={24} className="text-[#C084FC]" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <SampleForm
            id="pf"
            style={FORM}
            submit="Request a Quote →"
            fields={[
              { name: "name", label: "Your name", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true, half: true },
              { name: "type", label: "Type of project", type: "select", options: ["Film or series", "Animation", "Branded content", "Design", "Website or digital", "Not sure yet"] },
              { name: "budget", label: "Rough budget", type: "select", options: ["Under $5k", "$5k to $20k", "$20k to $50k", "Over $50k"], half: true },
              { name: "when", label: "When do you need it?", type: "date", half: true },
              { name: "message", label: "Tell us about it", type: "textarea", required: true },
            ]}
          />
        </div>
      </section>
      <Glow />
    </>
  );
}
