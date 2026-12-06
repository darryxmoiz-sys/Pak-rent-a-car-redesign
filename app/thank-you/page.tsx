import type { Metadata } from "next";
import Link from "next/link";
import { CallBtn, WaBtn, Wrap } from "@/components/ui";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false } };
export default function ThankYou() {
  return (
    <Wrap className="py-20">
      <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">Thank you</h1>
      <p className="mt-3 max-w-xl text-lg text-ice/80">Your enquiry is ready in WhatsApp. Send the message there and we will confirm availability and the rate. If WhatsApp did not open, message or call us directly.</p>
      <div className="mt-6 flex flex-wrap gap-3"><WaBtn /><CallBtn /></div>
      <p className="mt-8 text-ice/70"><Link href="/fleet" className="font-semibold text-brightred hover:underline">Back to our fleet</Link></p>
    </Wrap>
  );
}
