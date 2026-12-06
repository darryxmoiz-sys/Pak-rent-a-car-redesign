import Image from "next/image";
import Link from "next/link";
import { Car, price, seats, fuelText, NOTE } from "@/lib/site";

export default function CarCard({ c, sizes = "(max-width:640px) 100vw, 360px", priority = false }: { c: Car; sizes?: string; priority?: boolean }) {
  return (
    <Link href={`/fleet/${c.slug}`} className="group block h-full overflow-hidden rounded-2xl bg-navy transition hover:-translate-y-1 active:scale-[.98]">
      <div className="relative aspect-[4/3] overflow-hidden bg-panel">
        <Image src={c.images[0][0]} alt={c.images[0][1]} fill sizes={sizes} priority={priority} className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="space-y-1 p-4">
        <h3 className="font-display text-xl font-semibold leading-tight text-white">{c.name}</h3>
        <p className="text-sm text-ice/70">{c.type}{seats(c) ? `, ${seats(c)!.split(" (")[0]} seats` : ""}. {fuelText(c)}.</p>
        <p className="pt-1 font-semibold text-white">{price(c)} <span className="font-normal text-ice/70">per day in Lahore</span></p>
        <p className="text-sm text-brightred">{NOTE}</p>
      </div>
    </Link>
  );
}
