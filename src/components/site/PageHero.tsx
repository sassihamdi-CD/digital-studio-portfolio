import { useCopy } from "@/lib/i18n";
export function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  const c = useCopy();
  return (
    <section className="container-x pb-12 pt-16 md:pb-20 md:pt-24">
      <p className="eyebrow animate-rise">{c(eyebrow)}</p>
      <h1 className="animate-rise mt-6 max-w-5xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl">{c(title)}</h1>
      {sub && <p className="animate-rise mt-8 max-w-2xl text-base leading-7 md:text-lg text-muted-foreground">{c(sub)}</p>}
    </section>
  );
}
