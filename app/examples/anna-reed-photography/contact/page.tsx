import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { CONTACT, IMG } from "../data";
import { FORM } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function AnnaContact() {
  const rows: [LineIconName, string][] = [
    ["mail", CONTACT.email],
    ["phone", CONTACT.phone],
    ["pin", CONTACT.place],
  ];
  return (
    <section className="relative overflow-hidden">
      <img src={`${IMG}/coast.webp`} alt="Flax and an island at sunset" className="absolute inset-x-0 bottom-0 h-[50%] w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#1A2030_0%,#1A2030_45%,rgba(26,32,48,0.3)_80%,rgba(26,32,48,0.1)_100%)]" />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-12 px-5 pt-16 pb-48 md:px-8 md:pt-24 md:pb-60 lg:grid-cols-2">
        <div>
          <h1 className="m-0 font-serif text-[46px] font-normal md:text-[60px]">Let&apos;s Connect</h1>
          <p className="mt-4 mb-0 max-w-[440px] text-[18px] leading-relaxed text-white/85">
            Have a question, want to buy a print, or interested in a photography project? I&apos;d love to hear from you.
          </p>
          <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[17px]">
            {rows.map(([icon, text]) => (
              <li key={icon} className="flex items-center gap-4">
                <LineIcon name={icon} size={24} className="shrink-0" />
                {text}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-4">
            <LineIcon name="instagram" size={26} />
            <LineIcon name="facebook" size={26} />
            <LineIcon name="youtube" size={26} />
          </div>
        </div>
        <SampleForm
          id="anna"
          style={FORM}
          submit="Send Message →"
          fields={[
            { name: "name", label: "Your name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "type", label: "What's it about?", type: "select", options: ["Buying a print", "A photography project", "Something else"] },
            { name: "message", label: "Message", type: "textarea", required: true },
          ]}
        />
      </div>
    </section>
  );
}
