import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import MapBlock from "@/components/MapBlock";
import { Rule, Socials, Wrap } from "@/components/ui";
import { S, MAIN, SECOND } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us: Phone, WhatsApp, Address and Map in Lahore",
  description: "Call or WhatsApp PAK Rent A Car & Tours on 0306 6097119, 24 hours a day. Find our address on Sher Shah Rd, Kot Khawaja Saeed, Lahore, with a map and directions.",
  alternates: { canonical: "/contact" },
};
const L = "text-lg font-semibold text-white hover:text-brightred";
export default function Contact() {
  return (
    <>
      <PageHead crumbs={[["Contact"]]} title="Contact us" lead="Call or message us any time, 24 hours a day, 7 days a week." />
      <Wrap className="pb-12">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-4 rounded-2xl bg-navy p-5">
            <h2 className="font-display text-2xl font-semibold text-white">Phone and WhatsApp</h2>
            <p><a className={L} href={`tel:+${MAIN.intl}`} data-track="call">{MAIN.display}</a><span className="block text-ice/60">Call and WhatsApp</span></p>
            <p><a className={L} href={`tel:+${SECOND.intl}`} data-track="call">{SECOND.display}</a></p>
            <h2 className="pt-2 font-display text-2xl font-semibold text-white">Email</h2>
            <p><a className={L} href={`mailto:${S.EMAIL}`}>{S.EMAIL}</a></p>
          </div>
          <div className="space-y-4 rounded-2xl bg-navy p-5">
            <h2 className="font-display text-2xl font-semibold text-white">Follow us</h2>
            <Socials />
            <h2 className="pt-2 font-display text-2xl font-semibold text-white">How fast do we reply?</h2>
            <p className="text-ice/85">{S.RESPONSE_NOTE}</p>
          </div>
        </div>
      </Wrap>
      <section className="pb-16"><Wrap><Rule /><h2 className="mb-6 font-display text-4xl font-bold text-white">Find us in Lahore</h2><MapBlock /></Wrap></section>
    </>
  );
}
