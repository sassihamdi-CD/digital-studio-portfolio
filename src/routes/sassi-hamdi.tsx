import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import founder from "@/assets/founder.jpg";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/sassi-hamdi")({
  head: () => ({ meta: seo("Sassi Hamdi", "Senior Software Engineer, AI and Platform Engineer, founder of Adriforge.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Adriforge" title="Sassi Hamdi" sub="Senior Software Engineer, AI and Platform Engineer, founder of Adriforge." />
      <section className="container-x grid gap-12 pb-24 md:grid-cols-2"><div><img src={founder} alt="AI-generated placeholder portrait, not a verified photo of Sassi Hamdi" className="aspect-[4/5] w-full object-cover" /><p className="mt-3 text-xs text-muted-foreground">Illustrative portrait · real photo coming soon</p></div><div><h2 className="text-4xl">Your engineering partner in Italy.</h2><p className="mt-7 text-lg leading-relaxed text-muted-foreground">I’m Sassi Hamdi, founder of Adriforge. Together with three senior engineers, I help businesses turn ideas into reliable software, AI systems and cloud platforms.</p><p className="mt-6 leading-relaxed text-muted-foreground">Based in Italy and working through B2B contracts and consulting engagements, I bring a direct, hands-on approach to your project.</p><div className="mt-10 border-t border-border pt-6"><p className="eyebrow">Focus areas</p><p className="mt-4">Software engineering · Applied AI · Cloud & platforms · B2B consulting</p></div><p className="mt-8 text-sm text-muted-foreground">Verified experience timeline and downloadable CV will be added once the CV is supplied.</p></div></section><section className="container-x border-t border-border py-20"><h2 className="mb-10 text-4xl">Let’s work together</h2><LeadForm /></section>
    </>
  );
}
