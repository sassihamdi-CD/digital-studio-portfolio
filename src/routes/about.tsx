import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import team from "@/assets/hero-team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: seo("The studio", "Four senior engineers in Ancona, Milano, Roma and Bologna.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Adriforge" title="The studio" sub="Four senior engineers in Ancona, Milano, Roma and Bologna." />
      <section className="container-x pb-24"><img src={team} alt="Illustrative engineering team workspace" className="aspect-[16/8] w-full object-cover" /><p className="mt-3 text-xs text-muted-foreground">AI-generated studio image · team photos coming soon</p><div className="mt-14 grid gap-10 md:grid-cols-2"><h2 className="text-4xl">Four seniors.<br />One team.</h2><div className="space-y-6 text-lg leading-relaxed text-muted-foreground"><p>Led by Sassi Hamdi, Adriforge brings together four senior engineers for software development, applied AI and cloud consulting.</p><p>We work as an extension of your product team: direct communication, clear responsibilities and B2B agreements for fixed-scope projects or ongoing collaboration.</p></div></div></section>
    </>
  );
}
