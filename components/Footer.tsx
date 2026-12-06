import Link from "next/link";
import { S, MAIN, SECOND, NAV, directions } from "@/lib/site";
import { Socials, Wrap } from "./ui";
import { Logo } from "./Header";
import { CookieSettingsLink } from "./CookieBanner";

export default function Footer() {
  return (
    <footer className="border-t border-ice/10 bg-navy pb-24 pt-12 md:pb-12">
      <Wrap className="grid gap-10 md:grid-cols-3">
        <div className="space-y-3"><Logo /><p className="text-ice/70">Car, van and coaster rental with a driver in Lahore. Tours and wedding cars. Open 24 hours a day, 7 days a week.</p><Socials /></div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-white">Contact</h2>
          <p><a className="hover:text-brightred" href={`tel:+${MAIN.intl}`}>{MAIN.display}</a> (call and WhatsApp)</p>
          <p><a className="hover:text-brightred" href={`tel:+${SECOND.intl}`}>{SECOND.display}</a></p>
          <p><a className="hover:text-brightred" href={`mailto:${S.EMAIL}`}>{S.EMAIL}</a></p>
          <address className="not-italic text-ice/70">{S.BUSINESS}, {S.ADDRESS}</address>
          <a className="font-semibold text-brightred hover:underline" href={directions} target="_blank" rel="noopener">Get directions</a>
        </div>
        <div>
          <h2 className="mb-2 font-display text-xl font-semibold text-white">Pages</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
            {[...NAV.slice(1), ["FAQ", "/faq"], ["Privacy Policy", "/privacy"], ["Terms and Conditions", "/terms"]].map(([l, h]) => <li key={h}><Link className="text-ice/80 hover:text-white" href={h}>{l}</Link></li>)}
          </ul>
        </div>
      </Wrap>
      <Wrap className="mt-10 text-sm text-ice/50">© {new Date().getFullYear()} {S.BUSINESS}. <CookieSettingsLink /></Wrap>
    </footer>
  );
}
