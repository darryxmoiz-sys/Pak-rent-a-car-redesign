import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import VideoEmbed from "@/components/VideoEmbed";
import Faq from "@/components/Faq";
import TourForm from "@/components/TourForm";
import { Rule, Wrap, WaBtn, TextLink } from "@/components/ui";
import { cars, seats, S, VIDEOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tours from Lahore: Naran, Swat, Hunza, Skardu and Kashmir",
  description: "Per-seat group tours, private tours, couple tours, car-only rental and school trips to Naran Kaghan, Swat Kalam, Gilgit, Hunza, Skardu and Kashmir. Message us for a quote.",
  alternates: { canonical: "/tours" },
};
const WAYS: [string, string][] = [
  ["Per-seat group tours", "Cannot afford a whole vehicle? Join a group in the 19-seater Coaster and pay per seat. Hotel, food and meals, and transport are all included in the seat package."],
  ["Private tour, full vehicle", "Take a full car, Hiace Grand Cabin, Coaster or any vehicle in the fleet for your family or group."],
  ["Couple tours", "A private trip for two people (a couple), in a vehicle of your own."],
  ["Rent without fuel", "Only the vehicle. You pay for hotels, food and everything else, and fuel is not included."],
  ["School and university trips", "Group transport for school and university trips. Tell us the group size and destination."],
];
const PLACES = ["Naran Kaghan", "Swat Kalam", "Gilgit", "Hunza", "Skardu", "Kashmir", "Northern areas all over Pakistan"];
const STEPS: [string, string][] = [["Choose a way to travel", "Pick one of the five options above."], ["Message or call us", "Send your destination, dates and group size."], ["We send a quote", "The price depends on the destination, days, group size and vehicle."], ["Travel", "Meet your driver and go."]];
const tourCars = cars.filter(c => c.tour);

export default function Tours() {
  return (
    <>
      <PageHead crumbs={[["Tours"]]} title="Tours from Lahore" lead="Travel to the northern areas by the seat, with a private vehicle, as a couple, or with your school. Message us for a quote." msg="Hello, I would like a quote for a tour." />

      <section className="py-12"><Wrap>
        <Rule /><h2 className="font-display text-4xl font-bold text-white">Five ways to travel</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {WAYS.map(([t, d]) => (
            <li key={t} className="flex flex-col rounded-2xl bg-navy p-5">
              <h3 className="font-display text-2xl font-semibold text-white">{t}</h3>
              <p className="mt-2 flex-1 text-ice/80">{d}</p>
              <WaBtn className="mt-4 self-start" label="Message for a quote" msg={`Hello, I would like a quote for: ${t}.`} />
            </li>))}
        </ul>
      </Wrap></section>

      <section className="bg-navy py-12"><Wrap>
        <Rule /><h2 className="font-display text-4xl font-bold text-white">Destinations</h2>
        <ul className="mt-4 flex flex-wrap gap-2">{PLACES.map(p => <li key={p} className="rounded-full border border-ice/25 px-4 py-2 text-ice">{p}</li>)}</ul>
        <p className="mb-6 mt-6 text-ice/70">Watch our trips. Swipe to see more.</p>
        <ul className="noscroll -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {VIDEOS.tours.map((id, i) => <li key={id} className="w-[72%] shrink-0 snap-center md:w-auto"><VideoEmbed id={id} title={`Tour video ${i + 1}`} /></li>)}
        </ul>
      </Wrap></section>

      <section className="py-12"><Wrap>
        <Rule /><h2 className="font-display text-4xl font-bold text-white">Vehicles for tours</h2>
        <p className="mb-6 mt-2 text-ice/70">Ask for a quote for any of these, or any other vehicle in the fleet.</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tourCars.map(c => (
            <li key={c.slug} className="overflow-hidden rounded-2xl bg-navy">
              <div className="relative aspect-[4/3] bg-panel"><Image src={c.images[0][0]} alt={c.images[0][1]} fill sizes="(max-width:640px) 100vw, 280px" className="object-cover" /></div>
              <div className="space-y-1 p-4">
                <h3 className="font-display text-xl font-semibold leading-tight text-white">{c.name}</h3>
                <p className="text-sm text-ice/70">{c.type}{seats(c) ? `, ${seats(c)!.split(" (")[0]} seats` : ""}</p>
                <WaBtn className="mt-2 !px-4 !py-2 text-sm" label="Message for a quote" msg={`Hello, I would like a tour quote with the ${c.name}.`} />
              </div>
            </li>))}
        </ul>
      </Wrap></section>

      <section className="bg-navy py-12"><Wrap>
        <Rule /><h2 className="font-display text-4xl font-bold text-white">How it works</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-4">
          {STEPS.map(([t, d], i) => <li key={t}><span className="font-display text-3xl font-bold text-race">{i + 1}</span><h3 className="font-display text-xl font-semibold text-white">{t}</h3><p className="text-ice/75">{d}</p></li>)}
        </ol>
      </Wrap></section>

      <section id="request" className="scroll-mt-28 py-12"><Wrap>
        <Rule /><h2 className="mb-6 font-display text-4xl font-bold text-white">Request a tour</h2>
        <TourForm />
      </Wrap></section>

      <section className="bg-navy py-12"><Wrap>
        <Rule /><h2 className="mb-6 font-display text-4xl font-bold text-white">Tour questions</h2>
        <Faq items={S.FAQS.tours} />
      </Wrap></section>

      <section className="py-12"><Wrap>
        <p className="text-ice/80">Also see our <TextLink href="/fleet">fleet</TextLink>, <TextLink href="/weddings">wedding cars</TextLink> and <TextLink href="/reviews">customer reviews</TextLink>, or <Link href="/contact" className="font-semibold text-brightred underline-offset-4 hover:underline">contact us</Link>.</p>
      </Wrap></section>
    </>
  );
}
