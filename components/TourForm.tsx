"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { wa, S } from "@/lib/site";

const field = "w-full rounded-xl border border-ice/20 bg-panel px-4 py-3 text-base text-white placeholder:text-ice/40 focus:border-brightred";
const Row = ({ label, children }: { label: string; children: React.ReactNode }) => <label className="grid gap-1.5 text-sm font-medium text-ice/90">{label}{children}</label>;
const PLACES = ["Naran Kaghan", "Swat Kalam", "Gilgit", "Hunza", "Skardu", "Kashmir"];

export default function TourForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const msg = [
      `Hello ${S.BUSINESS}, I would like a quote for a tour.`,
      `Name: ${d.name}`, `Phone: ${d.phone}`, `Destination: ${d.destination}`,
      d.date && `Start date: ${d.date}`, d.days && `Number of days: ${d.days}`, d.group && `Group size: ${d.group}`, d.notes && `Notes: ${d.notes}`,
    ].filter(Boolean).join("\n");
    const url = wa(msg);
    setBusy(true);
    const w = window.open(url, "_blank");
    if (!w) { window.location.href = url; return; }
    w.opener = null;
    router.push("/thank-you");
  }
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl bg-navy p-5 sm:grid-cols-2" aria-label="Tour request">
      <Row label="Your name"><input name="name" required autoComplete="name" className={field} /></Row>
      <Row label="Phone number"><input name="phone" required type="tel" inputMode="tel" autoComplete="tel" className={field} /></Row>
      <Row label="Destination"><input name="destination" required list="places" placeholder="For example: Hunza" className={field} /><datalist id="places">{PLACES.map(p => <option key={p} value={p} />)}</datalist></Row>
      <Row label="Start date"><input name="date" type="date" className={field} /></Row>
      <Row label="Number of days"><input name="days" type="number" min={1} inputMode="numeric" className={field} /></Row>
      <Row label="Group size"><input name="group" type="number" min={1} inputMode="numeric" className={field} /></Row>
      <div className="sm:col-span-2"><Row label="Notes (optional)"><textarea name="notes" rows={3} placeholder="Per-seat, private vehicle, couple, car only, or a school trip" className={field} /></Row></div>
      <button disabled={busy} data-track="form" className="inline-flex min-h-12 items-center justify-center rounded-full bg-wa px-6 py-3 font-semibold text-obsidian transition hover:brightness-110 active:scale-95 disabled:opacity-60 sm:col-span-2">Ask for a quote on WhatsApp</button>
      <p className="text-sm text-ice/60 sm:col-span-2">This opens WhatsApp with your plan ready to send. We reply with a quote.</p>
    </form>
  );
}
