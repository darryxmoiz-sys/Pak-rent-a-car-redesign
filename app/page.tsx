import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import FleetCarousel from "@/components/FleetCarousel";
import VideoEmbed from "@/components/VideoEmbed";
import Faq from "@/components/Faq";
import { CallBtn, Rule, Socials, TextLink, WaBtn, Wrap } from "@/components/ui";
import { S, cars, review, VIDEOS, mapEmbed, mapOpen, directions } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const problems = [
  ["Surprise costs", "Rates are per day. We confirm the rate with you before you travel."],
  ["Late cars or unfamiliar drivers", "Every vehicle comes with a driver. Customers on Google call our drivers professional and our cars on time."],
  ["Too many separate bookings", "Cars, vans, coasters, tours and wedding cars all come from one team on one number."],
  ["A full vehicle is out of budget", "Join a group in our 19-seater Coaster and pay per seat. Hotel, food and transport are included."],
];
const ways = [
  ["Pay per seat", "Join a group tour and pay only for your seat.", "/tours"],
  ["Private vehicle", "Take a full car, Hiace Grand Cabin or Coaster for your group.", "/tours"],
  ["Rent without fuel", "Rent only the vehicle and pay for fuel, hotels and food yourself.", "/tours"],
  ["Couple and family trips", "A private trip in a vehicle of your own.", "/tours"],
  ["School and university trips", "Group transport. Tell us the group size and destination.", "/tours"],
  ["Wedding cars", "Day and night slots. Rent the car only or book a package.", "/weddings"],
];
const steps = ["Choose a vehicle or a trip.", "Message or call us.", "We confirm the rate.", "Travel."];
const picks = ["Zahid J.", "Bilal K.", "Madiha K."].map(review);

export default function Home() {
  return (
    <>
      <Hero />

      <section className="bg-navy py-12"><Wrap>
        <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {[[S.GOOGLE_RATING, "Google rating"], [String(S.GOOGLE_REVIEW_COUNT), "Google reviews"], ["24/7", "Service, every day"], [String(cars.length), "Vehicles"]].map(([v, l]) => (
            <div key={l}><dd className="font-display text-5xl font-bold text-white">{v}</dd><dt className="text-ice/70">{l}</dt></div>))}
        </dl>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {picks.map(r => <li key={r.name} className="rounded-2xl bg-panel p-5"><p className="text-ice/90">“{r.text}”</p><p className="mt-3 font-semibold text-white">{r.name}</p></li>)}
        </ul>
        <p className="mt-6"><TextLink href="/reviews">Read all reviews</TextLink></p>
      </Wrap></section>

      <section className="bg-ice py-16 text-obsidian"><Wrap>
        <Rule /><h2 className="max-w-2xl font-display text-4xl font-bold sm:text-5xl">Renting a vehicle should not be stressful</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {problems.map(([t, d]) => <div key={t} className="rounded-2xl bg-white p-6"><h3 className="font-display text-2xl font-semibold">{t}</h3><p className="mt-2 text-obsidian/75">{d}</p></div>)}
        </div>
      </Wrap></section>

      <section className="py-16"><Wrap>
        <Rule /><h2 className="max-w-2xl font-display text-4xl font-bold text-white sm:text-5xl">Six ways to travel with us</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {ways.map(([t, d, h]) => <li key={t} className="border-l-2 border-race pl-4"><h3 className="font-display text-2xl font-semibold text-white">{t}</h3><p className="mt-1 text-ice/80">{d}</p><Link href={h} className="mt-2 inline-block text-sm font-semibold text-brightred hover:underline">Learn more</Link></li>)}
        </ul>
      </Wrap></section>

      <section className="pb-16"><Wrap>
        <h2 className="mb-6 font-display text-4xl font-bold text-white">Where to next?</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[["Tours", "Naran Kaghan, Swat Kalam, Gilgit, Hunza, Skardu, Kashmir and more.", "/tours", "/cars/coaster.jpg", "Toyota Coaster Saloon 5C for tours from Lahore"], ["Weddings", "Wedding cars for day and night slots.", "/weddings", "/cars/fortuner-wedding.jpg", "Toyota Fortuner Legender decorated with roses for a wedding in Lahore"]].map(([t, d, h, img, alt]) => (
            <Link key={t} href={h} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/10]">
              <Image src={img} alt={alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
              <div className="absolute bottom-0 p-6"><h3 className="font-display text-4xl font-bold text-white">{t}</h3><p className="text-ice/90">{d}</p></div>
            </Link>))}
        </div>
      </Wrap></section>

      <section className="bg-navy py-16"><Wrap>
        <Rule /><h2 className="font-display text-4xl font-bold text-white sm:text-5xl">Browse our fleet</h2>
        <p className="mb-6 mt-2 text-ice/70">Swipe to see more. Highest price first. Rates are per day with a driver. Call to confirm the rate.</p>
        <FleetCarousel />
        <p className="mt-4"><TextLink href="/fleet">See all vehicles</TextLink></p>
      </Wrap></section>

      <section className="py-16"><Wrap className="grid items-center gap-8 md:grid-cols-2">
        <div><Rule /><h2 className="font-display text-4xl font-bold text-white sm:text-5xl">Watch us in action</h2><p className="mt-3 text-ice/80">See our vehicles on the road.</p></div>
        <VideoEmbed id={VIDEOS.home} title="PAK Rent A Car & Tours video" />
      </Wrap></section>

      <section className="bg-ice py-16 text-obsidian"><Wrap>
        <Rule /><h2 className="font-display text-4xl font-bold sm:text-5xl">How it works</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-4">
          {steps.map((s, i) => <li key={s} className="rounded-2xl bg-white p-5"><span className="font-display text-4xl font-bold text-darkred">{i + 1}</span><p className="mt-1 font-semibold">{s}</p></li>)}
        </ol>
      </Wrap></section>

      <section className="py-16"><Wrap className="max-w-3xl">
        <Rule /><h2 className="mb-6 font-display text-4xl font-bold text-white sm:text-5xl">Questions we often hear</h2>
        <Faq items={S.FAQS.home} />
      </Wrap></section>

      <section className="bg-navy py-16"><Wrap className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <Rule /><h2 className="font-display text-4xl font-bold text-white sm:text-5xl">Find us in Lahore</h2>
          <address className="not-italic text-ice/80">{S.BUSINESS}, {S.ADDRESS}</address>
          <div className="flex flex-wrap gap-3 pt-2"><a href={directions} target="_blank" rel="noopener" className="inline-flex rounded-full bg-race px-5 py-3 font-semibold text-white transition hover:bg-darkred active:scale-95">Get directions</a><a href={mapOpen} target="_blank" rel="noopener" className="inline-flex rounded-full border border-ice/30 px-5 py-3 font-semibold transition hover:border-white active:scale-95">Open in Google Maps</a></div>
        </div>
        <iframe src={mapEmbed} title="Map to PAK Rent A Car & Tours in Lahore" loading="lazy" className="h-72 w-full rounded-2xl border-0 bg-panel" />
      </Wrap></section>

      <section className="relative isolate overflow-hidden py-20 text-center">
        <Image src="/cars/land-cruiser-lc300.jpg" alt="Black Toyota Land Cruiser LC 300 for rent in Lahore" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-obsidian/80" />
        <Wrap><h2 className="font-display text-5xl font-bold text-white sm:text-6xl">Book today</h2>
          <p className="mx-auto mt-3 max-w-md text-ice">Call or WhatsApp any time, day or night. We confirm availability and the rate.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><WaBtn /><CallBtn /></div>
          <Socials className="mt-6 justify-center" /></Wrap>
      </section>
    </>
  );
}
