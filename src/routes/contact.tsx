import { useCopy } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { LeadForm } from "@/components/site/LeadForm";
import { seo } from "@/lib/seo";
import { siteContentQuery } from "@/lib/content";
import { useSuspenseQuery } from "@tanstack/react-query";
import { AgencyFAQ, EditorialSection } from "@/components/site/AgencySections";
import { business } from "@/lib/business";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: seo("Contact Adriforge — Start your project", "Send a project brief and get a written reply from a senior engineer within one business day.") }),
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  component: Contact,
});
function Contact() {
  const c = useCopy();
  const { data } = useSuspenseQuery(siteContentQuery);
  return (
    <>
      <PageHero eyebrow={c("Contact")} title={c("Start your project")} sub={c("Reply from a senior engineer within one business day.")} />
      <section className="container-x grid gap-12 pb-24 lg:grid-cols-[1fr_2fr]"><aside><p className="eyebrow">{c("Direct contact")}</p>{data.settings["contact_email"] && <a href={`mailto:${data.settings["contact_email"]}`} className="mt-5 block break-all text-lg underline underline-offset-4">{c(data.settings["contact_email"])}</a>}<div className="mt-10 space-y-3 border-t border-border pt-6 text-sm"><p>{c(business.owner)}{c("/ Adriforge")}</p><p className="text-muted-foreground">{c("Italy · European B2B engagements")}</p><p className="text-muted-foreground">{c("Partita IVA")}{c(business.vatNumber)}</p></div><p className="mt-8 max-w-sm text-sm leading-7 text-muted-foreground">{c("An initial brief can be short. A business goal, current situation and target date are enough to start a useful conversation.")}</p></aside><LeadForm /></section>
      <section className="bg-secondary"><EditorialSection number="01" label="What happens next" title={c("A conversation, not a sales funnel.")}><div className="grid gap-10 md:grid-cols-3">{[["We read your brief", "A senior engineer reviews your goal and the initial constraints."], ["We clarify the direction", "We discuss priorities, technical context and whether the engagement is a good fit."], ["We agree the starting point", "The next step may be discovery, a consulting session or a defined delivery proposal."]].map(([title, text], i) => <div className="reveal" key={title}><p className="text-accent">0{c(i + 1)}</p><h3 className="mt-5 text-3xl">{c(title)}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{c(text)}</p></div>)}</div></EditorialSection></section>
      <EditorialSection number="02" label="Before sharing your brief" title={c("A few useful details.")}><AgencyFAQ items={[["Should I include confidential documents?", "Not in the first message. Describe the project at a high level; an NDA can be arranged before exchanging sensitive materials."], ["Do I need a complete specification?", "No. Tell us the problem, your users and any existing system. Discovery can help define the scope."], ["Is there a minimum budget?", "There is no published fixed minimum. The scope and engagement model are discussed before a proposal is prepared."]]} /></EditorialSection>
    </>
  );
}
