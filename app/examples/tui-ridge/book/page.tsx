import type { Metadata } from "next";
import { IMG } from "../data";
import { Hero, IconRow } from "../ui";
import Availability from "./Availability";

export const metadata: Metadata = { title: "Book Your Stay" };

export default function TuiRidgeBook() {
  return (
    <>
      <Hero
        title="Book Your Stay"
        text="Check availability, choose your accommodation and plan your escape to Tui Ridge Retreat."
        img={`${IMG}/book.webp`}
        alt="Coffee plunger and mug on a deck rail overlooking a lake at sunrise"
      />
      <section className="relative z-10 mx-auto -mt-16 max-w-[1100px] px-5 md:px-8">
        <Availability />
      </section>
      <IconRow
        items={[
          ["calendar", "Flexible Bookings", "Plans change, we're here to help"],
          ["check", "Self-Check In", "Arrive at a time that suits you"],
          ["wifi", "Stay Connected", "Wi-Fi in all accommodation"],
          ["feather", "A Greener Stay", "Thoughtful choices for a lighter footprint"],
        ]}
      />
    </>
  );
}
