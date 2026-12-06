import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { S } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How PAK Rent A Car & Tours handles the details you share, analytics cookies and third-party services such as WhatsApp, Google Maps and YouTube.",
  alternates: { canonical: "/privacy" },
};
const sections: [string, string[]][] = [
  ["Who we are", [`This website belongs to ${S.BUSINESS}, ${S.ADDRESS}. You can contact us at ${S.EMAIL}.`]],
  ["What information we collect", [
    "Enquiry forms: when you fill in a booking or tour form, you type details such as your name, phone number, dates, route and notes. The form does not send them to our servers. It opens WhatsApp with your message ready, and you choose whether to send it.",
    "Calls and messages: when you call or message us, we receive your phone number and whatever you tell us.",
    "Analytics: if you accept analytics cookies, we use Google Analytics to count page views and taps on Call, WhatsApp and email, and form submissions.",
  ]],
  ["How we use it", ["We use your details to reply to you, confirm availability and rates, and arrange your rental, tour or wedding car."]],
  ["Cookies", [
    "Analytics cookies only run if you press Accept on the cookie banner. If you press Decline, analytics does not run. Your choice is saved in your browser.",
    "You can change your choice at any time with the Cookie settings link at the bottom of every page.",
  ]],
  ["Other services on this site", ["This site shows YouTube videos and a Google Map, and links to WhatsApp, Facebook, Instagram and TikTok. These services have their own privacy policies and may set their own cookies when you use them."]],
  ["Your choices", [`You can ask us to correct or delete the details we hold about you by writing to ${S.EMAIL}.`]],
  ["Changes to this policy", ["We may update this policy. The date at the top shows when it was last changed."]],
];
export default function Privacy() {
  return <Legal crumb="Privacy Policy" title="Privacy Policy" lead="What we collect, why, and the choices you have." sections={sections} />;
}
