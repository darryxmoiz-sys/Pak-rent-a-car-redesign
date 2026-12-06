"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function LogoReveal() {
  const [show, setShow] = useState(true);
  const reduce = useReducedMotion();
  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("pak-intro"); sessionStorage.setItem("pak-intro", "1"); } catch {}
    if (seen || reduce) { setShow(false); return; }
    const t = setTimeout(() => setShow(false), 1900);
    return () => clearTimeout(t);
  }, [reduce]);
  return (
    <AnimatePresence>{show && (
      <motion.div key="intro" exit={{ y: "-100%" }} transition={{ duration: .7, ease: [.76, 0, .24, 1] }} className="fixed inset-0 z-[100] grid place-items-center bg-obsidian" aria-hidden>
        <div className="text-center">
          <div className="overflow-hidden"><motion.p initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: .35, duration: .7, ease: "easeOut" }} className="font-display text-6xl font-bold tracking-wide text-white sm:text-8xl"><span className="text-race">PAK</span> Rent A Car</motion.p></div>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: .9, ease: "easeInOut" }} className="mx-auto mt-3 h-1 w-full origin-left bg-race" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-3 text-ice/70">& Tours, Lahore</motion.p>
        </div>
      </motion.div>)}
    </AnimatePresence>
  );
}
