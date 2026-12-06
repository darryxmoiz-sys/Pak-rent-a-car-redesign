"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, MAIN } from "@/lib/site";
import { CallBtn, Socials, Wrap } from "./ui";

export const Logo = () => <span className="font-display text-2xl font-bold leading-none tracking-wide"><span className="text-race">PAK</span> Rent A Car <span className="text-ice/60">& Tours</span></span>;
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-ice/10 bg-obsidian/95 backdrop-blur">
      <div className="border-b border-ice/10"><Wrap className="flex items-center justify-between py-1">
        <Socials className="[&_a]:h-8 [&_a]:w-8" />
        <a href={`tel:+${MAIN.intl}`} className="text-sm font-semibold text-ice/80 hover:text-white">{MAIN.display}</a>
      </Wrap></div>
      <Wrap className="flex items-center justify-between py-3">
        <Link href="/" aria-label="PAK Rent A Car & Tours home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {NAV.map(([l, h]) => <Link key={h} href={h} className="text-sm font-medium text-ice/80 transition hover:text-white">{l}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <CallBtn className="hidden !py-2 sm:inline-flex" />
          <button aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full border border-ice/25 lg:hidden">
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </Wrap>
      <AnimatePresence>{open && (
        <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-ice/10 bg-navy lg:hidden" aria-label="Mobile">
          <Wrap className="grid py-2">{NAV.map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="border-b border-ice/10 py-3 text-lg font-medium last:border-0">{l}</Link>)}</Wrap>
        </motion.nav>)}
      </AnimatePresence>
    </header>
  );
}
