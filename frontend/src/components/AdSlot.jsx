import useFetch from "../lib/useFetch.js";

export function AdSlot({ placement, fallback = "" }) {
  const { data } = useFetch(`/api/ads?placement=${placement}`);
  const ad = data?.[0];
  const image = ad?.image || fallback;
  if (!image) return null;
  const img = <img src={image} alt={ad?.title || "Advertisement"} loading="lazy" className="aspect-[1040/276] w-full rounded-[25px] object-cover" />;
  return (
    <section aria-label="Advertisement" className="mx-auto max-w-[66rem] px-4 py-12">
      {ad?.link ? <a href={ad.link} target="_blank" rel="noopener noreferrer" className="block">{img}</a> : img}
    </section>
  );
}
