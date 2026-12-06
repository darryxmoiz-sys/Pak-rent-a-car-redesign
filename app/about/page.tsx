import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { Rule, Wrap, TextLink } from "@/components/ui";
import { S, cars } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us: Car and Coaster Rental with Driver in Lahore",
  description: "PAK Rent A Car & Tours rents cars, vans and coasters with a driver in Lahore, and runs tours and wedding cars. Open 24 hours a day.",
  alternates: { canonical: "/about" },
};
const OFFER = ["Cars, SUVs, luxury cars, vans and coasters, all with a driver", "Per-seat group tours and private tours to the northern areas of Pakistan", "Couple tours, school and university trips, and car rental without fuel", "Wedding cars for day and night slots, car only or as a package"];
const H = ({ children }: { children: React.ReactNode }) => <><Rule /><h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{children}</h2></>;
export default function About() {
  return (
    <>
      <PageHead crumbs={[["About"]]} title="About us" lead="A car, van and coaster rental and tour company in Lahore, open 24 hours a day." />
      <Wrap className="space-y-12 pb-16">
        <div className="max-w-3xl space-y-12">
          <section className="space-y-3">
            <H>Who we are</H>
            <p className="text-lg text-ice/85">{S.BUSINESS} rents cars, vans and coasters in Lahore, Pakistan. All types of vehicles are available with a driver. The owner and main contact is {S.OWNER}.</p>
            <p className="text-ice/85">We are rated {S.GOOGLE_RATING} on Google from {S.GOOGLE_REVIEW_COUNT} reviews. Read them on the <TextLink href="/reviews">reviews page</TextLink>.</p>
          </section>
          <section className="space-y-3">
            <H>What we offer</H>
            <ul className="list-disc space-y-1 pl-5 text-ice/85">{OFFER.map(o => <li key={o}>{o}</li>)}</ul>
            <p className="text-ice/85">Our fleet has {cars.length} vehicles. See the <TextLink href="/fleet">fleet</TextLink>, the <TextLink href="/rates">rates</TextLink>, <TextLink href="/weddings">wedding cars</TextLink> and <TextLink href="/tours">tours</TextLink>.</p>
          </section>
          <section className="space-y-3">
            <H>How to book</H>
            <p className="text-ice/85">Choose a vehicle, then call or message us on WhatsApp, any time of day or night. Tell us the vehicle, dates and route. We confirm availability and the rate. Rates are per day, so call to confirm the rate.</p>
            <p className="text-ice/85">Find our address and phone numbers on the <TextLink href="/contact">contact page</TextLink>, or read the <TextLink href="/faq">FAQ</TextLink>.</p>
          </section>
        </div>
      </Wrap>
    </>
  );
}
