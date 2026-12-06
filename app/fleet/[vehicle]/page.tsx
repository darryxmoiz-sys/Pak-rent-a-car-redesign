import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { cars, bySlug, price, n, fuelText, NOTE } from "@/lib/site";
import { Crumbs } from "@/components/PageHead";
import Gallery from "@/components/Gallery";
import BookingForm from "@/components/BookingForm";
import CarCard from "@/components/CarCard";
import { CallBtn, WaBtn, Wrap } from "@/components/ui";

type P = { params: { vehicle: string } };
export const generateStaticParams = () => cars.map(c => ({ vehicle: c.slug }));
export function generateMetadata({ params }: P): Metadata {
  const c = bySlug(params.vehicle);
  if (!c) return {};
  return { title: `${c.name} for Rent in Lahore`, description: `${c.name} for rent with a driver in Lahore. ${c.blurb} Call to confirm the rate.`, alternates: { canonical: `/fleet/${c.slug}` } };
}
export default function Vehicle({ params }: P) {
  const c = bySlug(params.vehicle);
  if (!c) notFound();
  const others = cars.filter(o => o.slug !== c.slug).sort((a, b) => Math.abs(a.city - c.city) - Math.abs(b.city - c.city)).slice(0, 6).sort((a, b) => cars.indexOf(a) - cars.indexOf(b));
  const rows: [string, string][] = [["Category", c.type], ...c.specs.map(s => [s[0], s[1]] as [string, string]), ["Fuel", (c.fuel === "included" ? "Included" : "Not included")], ["Available for tours", c.tour ? "Yes" : "No"]];
  return (
    <>
      <Wrap><Crumbs items={[["Our Fleet", "/fleet"], [c.name]]} /></Wrap>
      <Wrap className="grid gap-8 py-6 lg:grid-cols-2 lg:gap-12">
        <Gallery images={c.images} />
        <div className="space-y-5">
          <div>
            <p className="text-ice/70">{c.type}</p>
            <h1 className="font-display text-4xl font-bold leading-none text-white sm:text-5xl">{c.name}</h1>
            <p className="mt-2 text-lg text-ice/80">{c.blurb}</p>
          </div>
          <div className="rounded-2xl bg-navy p-5">
            <p className="font-display text-3xl font-bold text-white">{price(c)} <span className="font-sans text-base font-normal text-ice/70">per day in Lahore</span></p>
            <p className="mt-1 text-white">{c.out ? <>PKR {n(c.out)} <span className="text-ice/70">per day outside Lahore</span></> : <span className="text-ice/70">Outside Lahore: rate on request</span>}</p>
            <p className="mt-2 font-semibold text-brightred">{NOTE}</p>
            <p className="mt-1 text-sm text-ice/60">With a driver. {fuelText(c)}.</p>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-y border-ice/10 py-4">
            {rows.map(([k, v]) => <div key={k} className="contents"><dt className="text-ice/60">{k}</dt><dd className="text-white">{v}</dd></div>)}
          </dl>
          <p className="text-ice/85">{c.description}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#book" className="inline-flex items-center justify-center rounded-full bg-race px-5 py-3 font-semibold text-white transition hover:bg-darkred active:scale-95">Book this vehicle</a>
            <WaBtn msg={`Hello, I would like to rent the ${c.name}.`} /><CallBtn />
          </div>
        </div>
      </Wrap>
      <Wrap className="py-10">
        <section id="book" aria-labelledby="book-h" className="scroll-mt-28">
          <h2 id="book-h" className="mb-4 font-display text-3xl font-bold text-white">Book the {c.name}</h2>
          <BookingForm carName={c.name} />
        </section>
      </Wrap>
      <Wrap className="pb-16 pt-6">
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold text-white">Other vehicles</h2>
          <Link href="/fleet" className="font-semibold text-brightred hover:underline">All vehicles</Link>
        </div>
        <ul className="noscroll -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4" aria-label="Other vehicles, highest price first">
          {others.map(o => <li key={o.slug} className="w-[78%] shrink-0 snap-start sm:w-[320px]"><CarCard c={o} sizes="(max-width:640px) 78vw, 320px" /></li>)}
        </ul>
      </Wrap>
    </>
  );
}
