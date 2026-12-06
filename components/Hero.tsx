"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { S } from "@/lib/site";
import { CallBtn, Socials, WaBtn, Wrap } from "./ui";

export default function Hero() {
  const ref = useRef(null), reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  return (
    <section ref={ref} className="relative flex min-h-[88svh] items-end overflow-hidden">
      <motion.div style={reduce ? undefined : { y }} className="absolute -inset-y-10 inset-x-0">
        <Image src="/cars/g-wagon.jpg" alt="White Mercedes G Wagon for rent in Lahore" fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/10" />
      <Wrap className="relative pb-12 pt-32">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: .7 }} className="max-w-3xl font-display text-5xl font-bold leading-[.95] text-white sm:text-7xl">Cars, vans and coasters with a driver in Lahore.</motion.h1>
        <p className="mt-4 max-w-xl text-lg text-ice">Tours to the northern areas and wedding cars. Open 24 hours a day.</p>
        <div className="mt-6 flex flex-wrap gap-3"><WaBtn /><CallBtn /></div>
        <div className="mt-6 flex flex-wrap items-center gap-4"><Socials /><p className="text-sm text-ice/80"><span className="font-semibold text-white">{S.GOOGLE_RATING}</span> on Google from {S.GOOGLE_REVIEW_COUNT} reviews</p></div>
      </Wrap>
    </section>
  );
}
