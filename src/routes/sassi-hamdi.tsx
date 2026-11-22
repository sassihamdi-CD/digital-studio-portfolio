import { useCopy } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import founder from "@/assets/founder.jpg";
import { LeadForm } from "@/components/site/LeadForm";
import { AgencyFAQ, Deliverables, EditorialSection } from "@/components/site/AgencySections";
import { business } from "@/lib/business";

export const Route = createFileRoute("/sassi-hamdi")({
  head: () => ({ meta: seo("Sassi Hamdi — Founder & B2B engineering consultant", "Work with Sassi Hamdi, founder of Adriforge in Italy, for software engineering, applied AI and platform consulting.") }),
  component: Page,
});

function Page() {
  const c = useCopy();
  return (
    <>
      <PageHero eyebrow={c("Adriforge")} title={c("Sassi Hamdi")} sub={c("Senior Software Engineer, AI and Platform Engineer, founder of Adriforge.")} />
      <section className="container-x grid gap-12 pb-24 md:grid-cols-2"><div><img src={founder} alt={c("AI-generated placeholder portrait, not a verified photo of Sassi Hamdi")} className="aspect-[4/5] w-full object-cover" /><p className="mt-3 text-xs text-muted-foreground">{c("Illustrative portrait · real photo coming soon")}</p></div><div><h2 className="text-4xl">{c("Your engineering partner in Italy.")}</h2><p className="mt-7 text-lg leading-relaxed text-muted-foreground">{c("I’m Sassi Hamdi, founder of Adriforge. Together with three senior engineers, I help businesses turn ideas into reliable software, AI systems and cloud platforms.")}</p><p className="mt-6 leading-relaxed text-muted-foreground">{c("Based in Italy and working through B2B contracts and consulting engagements, I bring a direct, hands-on approach to your project.")}</p><div className="mt-10 border-t border-border pt-6"><p className="eyebrow">{c("Independent professional / Italy")}</p><p className="mt-4">{c("Partita IVA")}{c(business.vatNumber)}</p><p className="mt-4">{c("Software engineering · Applied AI · Cloud & platforms · B2B consulting")}</p></div><p className="mt-8 text-sm text-muted-foreground">{c("Verified experience timeline and downloadable CV will be added once the CV is supplied.")}</p></div></section>
      <EditorialSection number="01" label="Where I can help" title={c("Technical clarity. Practical direction.")}><div className="grid gap-10 md:grid-cols-3">{[["Product & software", "Discuss architecture, integrations and the route from an initial concept to a maintainable application."], ["Applied AI", "Identify useful automation opportunities and evaluate how data quality, model behaviour and human review affect a real product."], ["Platform & delivery", "Review deployment workflows, cloud architecture and the operating requirements of a production system."]].map(([title, text]) => <div key={title} className="reveal"><h3 className="text-3xl">{c(title)}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{c(text)}</p></div>)}</div></EditorialSection>
      <EditorialSection number="02" label="Consulting engagements" title={c("Start with a question worth answering.")}><Deliverables items={["Architecture and technical decision review", "Product feasibility and delivery planning", "AI opportunity and integration assessment", "Cloud and engineering workflow review", "Hands-on engineering alongside your team", "A written scope before the engagement begins"]} /></EditorialSection>
      <EditorialSection number="03" label="Working together" title={c("Direct access, from the first conversation.")}><AgencyFAQ items={[["Can I work with you personally?", "Yes. Consulting engagements can be led directly by Sassi Hamdi. When a broader delivery team is useful, the scope can include the Adriforge senior engineering team."], ["Do you work under B2B contracts?", `Yes. Sassi Hamdi operates in Italy with Partita IVA ${business.vatNumber}. Scope, commercial terms and responsibilities are agreed before work begins.`], ["Can you share a full CV and project history?", "A verified CV and approved project history will be made available here when supplied. The project concepts on this site are illustrations, not verified client references."]]} /></EditorialSection>
      <section className="container-x border-t border-border py-20"><h2 className="mb-10 text-4xl">{c("Let’s work together")}</h2><LeadForm /></section>
    </>
  );
}
