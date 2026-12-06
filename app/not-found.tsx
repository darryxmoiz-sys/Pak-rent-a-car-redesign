import type { Metadata } from "next";
import Link from "next/link";
import { CallBtn, WaBtn, Wrap } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };
const LINKS: [string, string][] = [["Home", "/"], ["Our Fleet", "/fleet"], ["Weddings", "/weddings"], ["Tours", "/tours"], ["Rates", "/rates"], ["Contact", "/contact"]];
export default function NotFound() {
  return (
    <Wrap className="py-20">
      <p className="font-display text-6xl font-bold text-race">404</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">Page not found</h1>
      <p className="mt-3 max-w-xl text-lg text-ice/80">The page you are looking for does not exist or has moved. Try one of these pages, or contact us.</p>
      <ul className="mt-6 flex flex-wrap gap-2">{LINKS.map(([l, h]) => <li key={h}><Link href={h} className="inline-flex min-h-11 items-center rounded-full border border-ice/25 px-4 font-semibold hover:border-white">{l}</Link></li>)}</ul>
      <div className="mt-6 flex flex-wrap gap-3"><WaBtn /><CallBtn /></div>
    </Wrap>
  );
}
