import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { S } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms for using the PAK Rent A Car & Tours website and booking cars, vans, coasters, tours and wedding cars in Lahore.",
  alternates: { canonical: "/terms" },
};
const sections: [string, string[]][] = [
  ["About these terms", [`These terms cover your use of this website and your enquiries and bookings with ${S.BUSINESS}. By using the site you accept them.`]],
  ["Our services", ["We rent cars, vans and coasters with a driver, run per-seat and private tours, and provide wedding cars. The information on this site is general and may change."]],
  ["Rates", [
    "Rates on this site are per day, in Pakistani rupees, with a driver. They can change with your dates and route. Call to confirm the rate. We confirm the final price when you book.",
    "Fuel is not included unless the vehicle page says it is. A rental without fuel means you pay for fuel.",
    "Tour prices depend on the destination, number of days, group size and vehicle, and are given as a quote. Wedding package prices depend on the car and the distance.",
  ]],
  ["Bookings", ["The enquiry forms on this site open WhatsApp with your details. A booking is only confirmed when we confirm availability and the rate with you. Please give accurate details."]],
  ["Payment, cancellation and refunds", ["Payment, cancellation and refund terms are agreed when you book."]],
  ["Changes to these terms", ["We may update these terms. The date at the top shows when they were last changed."]],
  ["Contact", [`Questions about these terms: ${S.EMAIL}.`]],
];
export default function Terms() {
  return <Legal crumb="Terms and Conditions" title="Terms and Conditions" lead="The basics of using this site and booking with us." sections={sections} />;
}
