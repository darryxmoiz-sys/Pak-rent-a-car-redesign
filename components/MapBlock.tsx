import { S, mapEmbed, mapOpen, directions } from "@/lib/site";

export default function MapBlock() {
  return (
    <div className="grid items-center gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <address className="not-italic text-lg text-ice/90">{S.BUSINESS}, {S.ADDRESS}</address>
        <div className="flex flex-wrap gap-3 pt-1">
          <a href={directions} target="_blank" rel="noopener" className="inline-flex rounded-full bg-race px-5 py-3 font-semibold text-white transition hover:bg-darkred active:scale-95">Get directions</a>
          <a href={mapOpen} target="_blank" rel="noopener" className="inline-flex rounded-full border border-ice/30 px-5 py-3 font-semibold transition hover:border-white active:scale-95">Open in Google Maps</a>
        </div>
      </div>
      <iframe src={mapEmbed} title="Map to PAK Rent A Car & Tours in Lahore" loading="lazy" className="h-72 w-full rounded-2xl border-0 bg-panel" />
    </div>
  );
}
