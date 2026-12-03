import type { Metadata } from "next";
import LineIcon from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { BLOB, IMG } from "../data";
import { FORM, FeatureRow, Sun } from "../ui";

export const metadata: Metadata = { title: "For Families" };

export default function LittleExplorersFamilies() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:px-8 md:py-20">
          <div>
            <div className="flex items-start gap-4">
              <h1 className="m-0 font-round text-[46px] leading-[1.02] font-semibold md:text-[60px]">For Families</h1>
              <Sun className="-mt-4 hidden sm:block" />
            </div>
            <p className="mt-4 mb-0 max-w-[440px] text-[19px] leading-relaxed text-[#3A4870]">
              Your space for daily updates, photos, learning stories and centre information.
            </p>
            <img
              src={`${IMG}/families.webp`}
              alt="A mother and daughter hugging and laughing"
              className={`mt-8 block aspect-[3/2] w-full max-w-[520px] object-cover ${BLOB.b}`}
            />
          </div>
          <div>
            <div className="mb-2 flex items-center justify-center gap-2 font-round text-[26px] font-semibold">
              <LineIcon name="people" size={36} /> Family Login
            </div>
            <SampleForm
              id="login"
              style={FORM}
              submit="Log In →"
              successTitle="Family portal (sample)"
              fields={[
                { name: "email", label: "Email address", type: "email", required: true },
                { name: "password", label: "Password", type: "password", required: true },
              ]}
            />
            <p className="m-0 mt-3 text-center text-[15px] text-[#3A4870]">Forgot your password? Ask the office.</p>
          </div>
        </div>
      </section>
      <div className="pb-20">
        <FeatureRow
          items={[
            ["calendar", "Daily updates", "Meals, sleeps and what your child got up to"],
            ["star", "Learning stories", "Photos and notes from your child's teachers"],
            ["mail", "Notices", "Newsletters, events and reminders in one place"],
          ]}
        />
      </div>
    </>
  );
}
