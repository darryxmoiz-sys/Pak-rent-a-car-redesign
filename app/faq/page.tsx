import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Faq from "@/components/Faq";
import { Wrap, TextLink } from "@/components/ui";
import { S } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ: Car Rental with Driver in Lahore",
  description: "Answers about drivers, booking, fuel, rates, trips outside Lahore and group vehicles at PAK Rent A Car & Tours in Lahore.",
  alternates: { canonical: "/faq" },
};
export default function FaqPage() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: S.FAQS.general.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHead crumbs={[["FAQ"]]} title="Frequently asked questions" lead="Quick answers about booking, drivers, fuel and rates." msg="Hello, I have a question." />
      <Wrap className="pb-16">
        <Faq items={S.FAQS.general} />
        <p className="mt-6 text-ice/80">More questions? See <TextLink href="/tours">tours</TextLink>, <TextLink href="/weddings">weddings</TextLink> or <TextLink href="/contact">contact us</TextLink>.</p>
      </Wrap>
    </>
  );
}
