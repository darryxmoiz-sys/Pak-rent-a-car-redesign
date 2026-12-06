import Link from "next/link";
export default function Faq({ items }: { items: string[][] }) {
  return <div className="divide-y divide-ice/15 border-y border-ice/15">{items.map(([q, a, href, label]) => (
    <details key={q} className="group py-4"><summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-white">{q}<span className="plus text-2xl text-brightred transition-transform" aria-hidden>+</span></summary>
      <p className="mt-2 max-w-2xl text-ice/80">{a} {href && <Link href={href} className="font-semibold text-brightred hover:underline">{label}</Link>}</p></details>))}</div>;
}
