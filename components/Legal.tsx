import PageHead from "./PageHead";
import { Wrap } from "./ui";

export default function Legal({ crumb, title, lead, sections }: { crumb: string; title: string; lead: string; sections: [string, string[]][] }) {
  return (
    <>
      <PageHead crumbs={[[crumb]]} title={title} lead={lead} />
      <Wrap className="pb-16">
        <div className="max-w-3xl space-y-8">
          <p className="text-sm text-ice/60">Last updated: December 2026</p>
          {sections.map(([h, ps]) => <section key={h} className="space-y-3"><h2 className="font-display text-2xl font-semibold text-white">{h}</h2>{ps.map(p => <p key={p} className="text-ice/85">{p}</p>)}</section>)}
        </div>
      </Wrap>
    </>
  );
}
