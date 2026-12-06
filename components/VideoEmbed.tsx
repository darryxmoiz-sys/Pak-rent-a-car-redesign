export default function VideoEmbed({ id, title }: { id: string; title: string }) {
  return <div className="mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-2xl bg-panel"><iframe className="h-full w-full" src={`https://www.youtube.com/embed/${id}`} title={title} loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen /></div>;
}
