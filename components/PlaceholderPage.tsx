export function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="mx-auto min-h-[45vh] max-w-5xl px-[5%] py-16">
      <h1 className="text-4xl font-extrabold">{title}</h1>
    </section>
  );
}
