export function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <section className="container-x pb-12 pt-16 md:pb-20 md:pt-28">
      <p className="eyebrow animate-rise">{eyebrow}</p>
      <h1 className="animate-rise mt-6 max-w-5xl text-5xl md:text-8xl">{title}</h1>
      {sub && <p className="animate-rise mt-8 max-w-2xl text-lg text-muted-foreground">{sub}</p>}
    </section>
  );
}
