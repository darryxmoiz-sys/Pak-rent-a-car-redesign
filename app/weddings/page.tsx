import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import VideoEmbed from "@/components/VideoEmbed";
import Faq from "@/components/Faq";
import CarCard from "@/components/CarCard";
import { CallBtn, Rule, Wrap, WaBtn, TextLink } from "@/components/ui";
import { cars, S, VIDEOS, NOTE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wedding Cars in Lahore: Day and Night Slots",
  description: "Rent wedding cars in Lahore with a driver: Mercedes S Class, G Wagon, Range Rover, limousines, Land Cruiser and more. Day 12 pm to 5 pm, night 6 pm to 10 pm. Car only or wedding package.",
  alternates: { canonical: "/weddings" },
};
const SLUGS = ["mercedes-s-class", "mercedes-g-wagon", "range-rover", "limousine-white", "limousine-black", "toyota-land-cruiser-lc300", "toyota-land-cruiser-prado", "mercedes-c-class", "audi-a6", "toyota-fortuner-legender", "honda-civic-x"];
const wedCars = cars.filter(c => SLUGS.includes(c.slug));
const SLOTS: [string, string][] = [["Day", "12 pm to 5 pm"], ["Night", "6 pm to 10 pm"]];
const STEPS: [string, string][] = [["Choose your car", "Pick from the wedding cars below."], ["Send your details", "Date, slot, venue and the car you like, by WhatsApp or call."], ["We confirm", "We confirm availability and the rate with you."]];

export default function Weddings() {
  return (
    <>
      <PageHead crumbs={[["Weddings"]]} title="Wedding cars" lead="Day and night slots. Rent just the car, even for a wedding outside Lahore, or book a wedding package." msg="Hello, I would like a wedding car." />

      <section className="py-12"><Wrap className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <Rule /><h2 className="font-display text-4xl font-bold text-white">Wedding timings</h2>
          <ul className="mt-6 grid gap-3">
            {SLOTS.map(([s, t]) => (
              <li key={s} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy p-5">
                <div><h3 className="font-display text-2xl font-semibold text-white">{s}</h3><p className="text-lg text-ice/80">{t}</p></div>
                <WaBtn label={`Book the ${s.toLowerCase()} slot`} msg={`Hello, I would like a wedding car for the ${s.toLowerCase()} slot (${t}).`} />
              </li>))}
          </ul>
        </div>
        <VideoEmbed id={VIDEOS.weddings} title="Wedding cars video" />
      </Wrap></section>

      <section className="bg-navy py-12"><Wrap>
        <Rule /><h2 className="font-display text-4xl font-bold text-white">Two ways to book</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl bg-obsidian p-5">
            <h3 className="font-display text-2xl font-semibold text-white">Wedding package</h3>
            <p className="mt-2 flex-1 text-ice/80">The price depends on the car you choose and the distance. Message or call us for a quote.</p>
            <WaBtn className="mt-4 self-start" label="Message for a quote" msg="Hello, I would like a quote for a wedding package." />
          </div>
          <div className="flex flex-col rounded-2xl bg-obsidian p-5">
            <h3 className="font-display text-2xl font-semibold text-white">Car rental only</h3>
            <p className="mt-2 flex-1 text-ice/80">You pay only for the car rental. This works for outstation weddings too.</p>
            <WaBtn className="mt-4 self-start" label="Rent the car only" msg="Hello, I would like to rent a car only for a wedding." />
          </div>
        </div>
      </Wrap></section>

      <section className="py-12"><Wrap>
        <Rule /><h2 className="font-display text-4xl font-bold text-white">Wedding cars</h2>
        <p className="mb-6 mt-2 text-ice/70">Highest price first. Rates are per day for the car rental only, with a driver. {NOTE}.</p>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {wedCars.map(c => <li key={c.slug}><CarCard c={c} /></li>)}
        </ul>
        <p className="mt-6"><TextLink href="/fleet">See all vehicles</TextLink></p>
      </Wrap></section>

      <section className="bg-navy py-12"><Wrap>
        <Rule /><h2 className="font-display text-4xl font-bold text-white">How booking works</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {STEPS.map(([t, d], i) => <li key={t}><span className="font-display text-3xl font-bold text-race">{i + 1}</span><h3 className="font-display text-xl font-semibold text-white">{t}</h3><p className="text-ice/75">{d}</p></li>)}
        </ol>
        <div className="mt-6 flex flex-wrap gap-3"><WaBtn msg="Hello, I would like to book a wedding car. Date, slot, venue and car:" /><CallBtn /></div>
      </Wrap></section>

      <section className="py-12"><Wrap>
        <Rule /><h2 className="mb-6 font-display text-4xl font-bold text-white">Wedding questions</h2>
        <Faq items={S.FAQS.weddings} />
      </Wrap></section>

      <section className="pb-16"><Wrap>
        <p className="text-ice/80">Also see our <TextLink href="/rates">rates</TextLink>, <TextLink href="/tours">tours</TextLink> and <TextLink href="/reviews">customer reviews</TextLink>.</p>
      </Wrap></section>
    </>
  );
}
