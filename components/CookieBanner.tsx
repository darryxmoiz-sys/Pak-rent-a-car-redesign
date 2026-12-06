"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export const CONSENT_KEY = "pak-consent";
export function CookieSettingsLink() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))} className="underline-offset-4 hover:text-white hover:underline">Cookie settings</button>;
}
export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { if (!localStorage.getItem(CONSENT_KEY)) setShow(true); } catch { setShow(true); }
    const open = () => setShow(true);
    window.addEventListener("open-cookie-settings", open);
    return () => window.removeEventListener("open-cookie-settings", open);
  }, []);
  const choose = (v: "granted" | "denied") => {
    try { localStorage.setItem(CONSENT_KEY, v); } catch {}
    window.dispatchEvent(new CustomEvent("pak-consent", { detail: v }));
    setShow(false);
  };
  return (
    <AnimatePresence>{show && (
      <motion.div role="dialog" aria-label="Cookie settings" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} className="fixed inset-x-3 bottom-[72px] z-50 mx-auto max-w-xl rounded-2xl border border-ice/15 bg-navy p-4 shadow-2xl md:bottom-4 md:left-4 md:right-auto md:mx-0">
        <p className="text-sm text-ice/90">We use analytics cookies to see which pages and buttons are used. They only run if you accept. Read our <Link href="/privacy" className="font-semibold text-brightred underline-offset-4 hover:underline">Privacy Policy</Link>.</p>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => choose("granted")} className="min-h-11 flex-1 rounded-full bg-race px-4 font-semibold text-white transition hover:bg-darkred active:scale-95">Accept</button>
          <button type="button" onClick={() => choose("denied")} className="min-h-11 flex-1 rounded-full border border-ice/30 px-4 font-semibold transition hover:border-white active:scale-95">Decline</button>
        </div>
      </motion.div>)}
    </AnimatePresence>
  );
}
