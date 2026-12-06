import { S, MAIN, SECOND } from "./site";
export const businessLd = {
  "@context": "https://schema.org",
  "@type": ["AutoRental", "LocalBusiness"],
  "@id": `${S.SITE}/#business`,
  name: S.BUSINESS,
  url: S.SITE,
  image: `${S.SITE}/og.jpg`,
  description: "Car, van and coaster rental with a driver in Lahore, Pakistan. Per-seat and private tours to the northern areas, and wedding cars.",
  telephone: [`+${MAIN.intl}`, `+${SECOND.intl}`],
  email: S.EMAIL,
  address: { "@type": "PostalAddress", streetAddress: "Sher Shah Rd, near Anmol Marriage Hall, Kot Khawaja Saeed", addressLocality: "Lahore", postalCode: "54000", addressCountry: "PK" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" }],
  areaServed: [{ "@type": "City", name: "Lahore" }, { "@type": "Country", name: "Pakistan" }],
  sameAs: [S.SOCIAL.facebook, S.SOCIAL.instagram, S.SOCIAL.tiktok],
};
