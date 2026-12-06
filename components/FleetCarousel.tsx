import Image from "next/image";
import Link from "next/link";
import { cars, price, seats, NOTE } from "@/lib/site";

export default function FleetCarousel() {
  return (
    <ul className="noscroll -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4" aria-label="Vehicles, highest price first">
      {cars.map(c => (
        <li key={c.slug} className="w-[78%] shrink-0 snap-start sm:w-[320px]">
          <Link href={`/fleet/${c.slug}`} className="group block overflow-hidden rounded-2xl bg-navy transition hover:-translate-y-1 active:scale-[.98]">
            <div className="relative aspect-[4/3] overflow-hidden bg-panel"><Image src={c.images[0][0]} alt={c.images[0][1]} fill sizes="(max-width:640px) 78vw, 320px" className="object-cover transition duration-500 group-hover:scale-105" /></div>
            <div className="space-y-1 p-4">
              <h3 className="font-display text-xl font-semibold leading-tight text-white">{c.name}</h3>
              <p className="text-sm text-ice/70">{c.type}{seats(c) ? `, ${seats(c)!.split(" (")[0]} seats` : ""}</p>
              <p className="pt-1 font-semibold text-white">{price(c)} <span className="font-normal text-ice/70">per day in Lahore</span></p>
              <p className="text-sm text-brightred">{NOTE}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
