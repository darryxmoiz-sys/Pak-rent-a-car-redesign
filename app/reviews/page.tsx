import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { Wrap, WaBtn } from "@/components/ui";
import { S, mapOpen } from "@/lib/site";

export const metadata: Metadata = {
  title: "Customer Reviews: 5.0 on Google",
  description: "Read real Google reviews of PAK Rent A Car & Tours in Lahore: 5.0 rating from 197 reviews for clean cars, professional drivers and on-time service.",
  alternates: { canonical: "/reviews" },
};
export default function Reviews() {
  return (
    <>
      <PageHead crumbs={[["Reviews"]]} title="Customer reviews" lead="Real reviews from our Google Business Profile, in our customers' own words." />
      <Wrap className="pb-16">
        <div className="flex flex-wrap items-center gap-6 rounded-2xl bg-navy p-6">
          <div><p className="font-display text-6xl font-bold text-white">{S.GOOGLE_RATING}</p><p className="text-brightred" aria-hidden>★★★★★</p></div>
          <p className="flex-1 text-lg text-ice/85">{S.GOOGLE_RATING} rating from {S.GOOGLE_REVIEW_COUNT} reviews on Google.</p>
          <div className="flex flex-wrap gap-3">
            <a href={mapOpen} target="_blank" rel="noopener" className="inline-flex rounded-full bg-race px-5 py-3 font-semibold text-white transition hover:bg-darkred active:scale-95">See all reviews on Google</a>
            <WaBtn label="Share your experience" msg="Hello, I would like to share my experience with PAK Rent A Car & Tours." />
          </div>
        </div>
        <h2 className="sr-only">{S.reviews.length} Google reviews</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {S.reviews.map(r => (
            <li key={r.name} className="rounded-2xl bg-navy p-5">
              <p className="text-brightred" aria-hidden>★★★★★</p>
              <blockquote className="mt-2 text-ice/90">“{r.text}”</blockquote>
              <p className="mt-3 font-semibold text-white">{r.name}<span className="font-normal text-ice/60">, Google review{"car" in r ? ` about the ${r.car}` : ""}</span></p>
            </li>))}
        </ul>
      </Wrap>
    </>
  );
}
