"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONSENT_KEY } from "./CookieBanner";

const ID = process.env.NEXT_PUBLIC_GA_ID;
type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; __gaInit?: boolean } & Record<string, unknown>;

export default function Analytics() {
  const [ok, setOk] = useState(false);
  const path = usePathname();
  useEffect(() => {
    try { setOk(localStorage.getItem(CONSENT_KEY) === "granted"); } catch {}
    const h = (e: Event) => setOk((e as CustomEvent).detail === "granted");
    window.addEventListener("pak-consent", h);
    return () => window.removeEventListener("pak-consent", h);
  }, []);
  useEffect(() => {
    if (!ID) return;
    const w = window as unknown as W;
    w["ga-disable-" + ID] = !ok;
    if (!ok || w.__gaInit) return;
    w.__gaInit = true;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer!.push(arguments); };
    w.gtag("js", new Date());
    w.gtag("config", ID, { send_page_view: false });
  }, [ok]);
  useEffect(() => {
    if (!ID || !ok) return;
    (window as unknown as W).gtag?.("event", "page_view", { page_path: path, page_title: document.title });
  }, [ok, path]);
  useEffect(() => {
    if (!ID || !ok) return;
    const w = window as unknown as W;
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a,button");
      if (!a) return;
      const t = a.getAttribute("data-track");
      const name = t && t !== "form" ? t : (a.getAttribute("href") || "").startsWith("mailto:") ? "email" : null;
      if (name) w.gtag?.("event", `tap_${name}`, { page_path: location.pathname });
    };
    const submit = () => w.gtag?.("event", "form_submit", { page_path: location.pathname });
    document.addEventListener("click", click);
    document.addEventListener("submit", submit);
    return () => { document.removeEventListener("click", click); document.removeEventListener("submit", submit); };
  }, [ok]);
  return ID && ok ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} strategy="afterInteractive" /> : null;
}
