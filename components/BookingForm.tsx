"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { wa, S } from "@/lib/site";

const field = "w-full rounded-xl border border-ice/20 bg-panel px-4 py-3 text-base text-white placeholder:text-ice/40 focus:border-brightred";
const Row = ({ label, children }: { label: string; children: React.ReactNode }) => <label className="grid gap-1.5 text-sm font-medium text-ice/90">{label}{children}</label>;

export default function BookingForm({ carName }: { carName: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const lines = [
      `Hello ${S.BUSINESS}, I would like to book the ${carName}.`,
      `Name: ${d.name}`, `Phone: ${d.phone}`, `Start date: ${d.date}`,
      d.days && `Number of days: ${d.days}`, d.route && `Route or destination: ${d.route}`, d.notes && `Notes: ${d.notes}`,
      "Please confirm availability and the rate.",
    ].filter(Boolean).join("\n");
    const url = wa(lines);
    setBusy(true);
    const w = window.open(url, "_blank");
    if (!w) { window.location.href = url; return; }
    w.opener = null;
    router.push("/thank-you");
  }
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl bg-navy p-5 sm:grid-cols-2" aria-label={`Book the ${carName}`}>
      <Row label="Your name"><input name="name" required autoComplete="name" className={field} /></Row>
      <Row label="Phone number"><input name="phone" required type="tel" inputMode="tel" autoComplete="tel" className={field} /></Row>
      <Row label="Start date"><input name="date" required type="date" className={field} /></Row>
      <Row label="Number of days"><input name="days" type="number" min={1} inputMode="numeric" className={field} /></Row>
      <div className="sm:col-span-2"><Row label="Route or destination"><input name="route" placeholder="For example: Lahore city, or Lahore to Hunza" className={field} /></Row></div>
      <div className="sm:col-span-2"><Row label="Notes (optional)"><textarea name="notes" rows={3} className={field} /></Row></div>
      <button disabled={busy} data-track="form" className="sm:col-span-2 inline-flex min-h-12 items-center justify-center rounded-full bg-wa px-6 py-3 font-semibold text-obsidian transition hover:brightness-110 active:scale-95 disabled:opacity-60">Send on WhatsApp</button>
      <p className="text-sm text-ice/60 sm:col-span-2">This opens WhatsApp with your details ready to send. We confirm availability and the rate with you.</p>
    </form>
  );
}
