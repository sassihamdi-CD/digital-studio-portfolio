import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/legal")({
  head: () => ({ meta: seo("Legal notice", "Company details for Adriforge.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Adriforge" title="Legal notice" sub="Company details for Adriforge." />
      <section className="container-x pb-24 text-muted-foreground"><p className="max-w-2xl">Sassi Hamdi — Partita IVA to be added — Ancona, Italy.</p></section>
    </>
  );
}
