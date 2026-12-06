import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { Wrap } from "@/components/ui";
import { cars, price, n, fuelText, NOTE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rates: Car, SUV, Van and Coaster Rental Prices in Lahore",
  description: "Per-day rates for every vehicle we rent with a driver in Lahore and outside Lahore, highest price first. Call to confirm the rate.",
  alternates: { canonical: "/rates" },
};
const th = "px-4 py-3 text-left font-semibold text-white";
export default function Rates() {
  return (
    <>
      <PageHead crumbs={[["Rates"]]} title="Rates" lead="Per-day rates for every vehicle, highest price first. All rentals are with a driver." msg="Hello, I would like to confirm a rate." />
      <Wrap className="pb-16">
        <p className="mb-4 rounded-xl bg-navy p-4 text-ice/85"><strong className="text-brightred">{NOTE}.</strong> Rates are per day in Pakistani rupees and can change with your dates and route. A rental without fuel means you pay for fuel.</p>
        <div className="overflow-x-auto rounded-2xl border border-ice/10">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">Vehicle rates per day, highest price first</caption>
            <thead className="bg-panel"><tr><th scope="col" className={`${th} sticky left-0 bg-panel`}>Vehicle</th><th scope="col" className={th}>In Lahore, per day</th><th scope="col" className={th}>Outside Lahore, per day</th><th scope="col" className={th}>Fuel</th></tr></thead>
            <tbody>
              {cars.map(c => (
                <tr key={c.slug} className="border-t border-ice/10 align-top">
                  <th scope="row" className="sticky left-0 bg-navy px-4 py-3 font-medium"><Link href={`/fleet/${c.slug}`} className="text-white hover:text-brightred">{c.name}</Link><span className="block text-sm font-normal text-ice/60">{c.type}</span></th>
                  <td className="px-4 py-3 text-white">{price(c)}<span className="block text-xs text-brightred">{NOTE}</span></td>
                  <td className="px-4 py-3 text-white">{c.out ? <>PKR {n(c.out)}<span className="block text-xs text-brightred">{NOTE}</span></> : <span className="text-brightred">{NOTE}</span>}</td>
                  <td className="px-4 py-3 text-ice/80">{(c.fuel === "included" ? "Included" : "Not included")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-ice/70">Looking for a trip or a wedding car? See <Link className="font-semibold text-brightred hover:underline" href="/tours">Tours</Link> and <Link className="font-semibold text-brightred hover:underline" href="/weddings">Weddings</Link>.</p>
      </Wrap>
    </>
  );
}
