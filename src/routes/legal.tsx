import { useCopy } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import { business } from "@/lib/business";

export const Route = createFileRoute("/legal")({
  head: () => ({ meta: seo("Legal notice — Adriforge / Sassi Hamdi", "Business identification for Sassi Hamdi, Partita IVA 03056830429, operating as Adriforge in Italy.") }),
  component: Page,
});

function Page() {
  const c = useCopy();
  return (
    <>
      <PageHero eyebrow={c("Adriforge")} title={c("Legal notice")} sub={c("Company details for Adriforge.")} />
      <section className="container-x pb-24"><dl className="max-w-3xl divide-y divide-border">{[["Professional", business.owner], ["Website brand", "Adriforge"], ["Partita IVA", business.vatNumber], ["Country", "Italy"], ["Business activity", "B2B software engineering and technical consulting"]].map(([label, value]) => <div key={label} className="grid gap-3 py-6 sm:grid-cols-2"><dt className="text-sm text-muted-foreground">{c(label)}</dt><dd>{c(value)}</dd></div>)}</dl><p className="mt-10 max-w-2xl text-sm leading-7 text-muted-foreground">{c("Registered address and any additional required legal information are awaiting confirmation. This notice should be completed and reviewed before publication.")}</p></section>
    </>
  );
}
