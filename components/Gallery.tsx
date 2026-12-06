"use client";
import Image from "next/image";
import { useRef, useState } from "react";

export default function Gallery({ images }: { images: string[][] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [i, setI] = useState(0);
  const go = (k: number) => { const el = ref.current; if (el) { el.scrollTo({ left: k * el.clientWidth, behavior: "smooth" }); setI(k); } };
  const many = images.length > 1;
  return (
    <div>
      <div className="relative">
        <ul ref={ref} onScroll={e => { const el = e.currentTarget; setI(Math.round(el.scrollLeft / el.clientWidth)); }} className="noscroll flex snap-x snap-mandatory overflow-x-auto rounded-2xl bg-panel" aria-label="Vehicle photos">
          {images.map(([src, alt], k) => (
            <li key={src} className="relative aspect-[4/3] w-full shrink-0 snap-center">
              <Image src={src} alt={alt} fill priority={k === 0} sizes="(max-width:1024px) 100vw, 600px" className="object-cover" />
            </li>
          ))}
        </ul>
        {many && <>
          <button type="button" aria-label="Previous photo" disabled={i === 0} onClick={() => go(i - 1)} className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-obsidian/70 text-xl text-white backdrop-blur disabled:opacity-30 sm:grid">‹</button>
          <button type="button" aria-label="Next photo" disabled={i === images.length - 1} onClick={() => go(i + 1)} className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-obsidian/70 text-xl text-white backdrop-blur disabled:opacity-30 sm:grid">›</button>
          <p className="absolute bottom-2 right-2 rounded-full bg-obsidian/70 px-3 py-1 text-sm text-white" aria-live="polite">{i + 1} / {images.length}</p>
        </>}
      </div>
      {many && <div className="mt-3 flex gap-2">
        {images.map(([src, alt], k) => (
          <button key={src} type="button" aria-label={`Show photo ${k + 1}`} aria-current={k === i} onClick={() => go(k)} className={`relative h-16 w-24 overflow-hidden rounded-lg border-2 transition ${k === i ? "border-race" : "border-transparent opacity-70 hover:opacity-100"}`}>
            <Image src={src} alt={alt} fill sizes="96px" className="object-cover" />
          </button>
        ))}
      </div>}
    </div>
  );
}
