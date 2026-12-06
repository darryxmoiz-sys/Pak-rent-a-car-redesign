import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { CallBtn, WaBtn, Wrap } from "./ui";

export type Crumb = [string, string?];
export function Crumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [["Home", "/"], ...items];
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, ...(href ? { item: SITE_URL + href } : {}) })) };
  return (
    <nav aria-label="Breadcrumb" className="pt-5 text-sm text-ice/60">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {all.map(([l, h], i) => <li key={l} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden>/</span>}
          {h ? <Link href={h} className="hover:text-white">{l}</Link> : <span aria-current="page" className="text-ice">{l}</span>}
        </li>)}
      </ol>
    </nav>
  );
}
export default function PageHead({ crumbs, title, lead, msg }: { crumbs: Crumb[]; title: string; lead: string; msg?: string }) {
  return (
    <Wrap className="pb-6">
      <Crumbs items={crumbs} />
      <h1 className="mt-4 font-display text-4xl font-bold leading-none text-white sm:text-5xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-ice/80">{lead}</p>
      <div className="mt-5 flex flex-wrap gap-3"><WaBtn msg={msg} /><CallBtn /></div>
    </Wrap>
  );
}
