"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { cars, CATS } from "@/lib/site";
import CarCard from "./CarCard";

export default function FleetGrid() {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? cars : cars.filter(c => c.type === cat);
  const tabs = ["All", ...CATS];
  return (
    <>
      <div role="group" aria-label="Filter by category" className="noscroll -mx-5 flex gap-2 overflow-x-auto px-5 pb-3">
        {tabs.map(t => {
          const count = t === "All" ? cars.length : cars.filter(c => c.type === t).length;
          const on = t === cat;
          return <button key={t} type="button" aria-pressed={on} onClick={() => setCat(t)} className={`min-h-11 shrink-0 rounded-full border px-4 font-semibold transition active:scale-95 ${on ? "border-race bg-race text-white" : "border-ice/25 text-ice/80 hover:border-ice/60"}`}>{t} ({count})</button>;
        })}
      </div>
      <p aria-live="polite" className="mb-4 mt-2 text-sm text-ice/70">{list.length} {list.length === 1 ? "vehicle" : "vehicles"}, highest price first. Rates are per day with a driver.</p>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c, i) => (
          <motion.li layout key={c.slug} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .25 }}>
            <CarCard c={c} priority={i < 2} />
          </motion.li>
        ))}
      </ul>
    </>
  );
}
