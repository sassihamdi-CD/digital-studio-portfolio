import { useCopy } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import { siteContentQuery } from "@/lib/content";
import { useSuspenseQuery } from "@tanstack/react-query";
import { LeadForm } from "@/components/site/LeadForm";
import { AgencyFAQ, Deliverables, DeliveryProcess, EditorialSection } from "@/components/site/AgencySections";
import { serviceGuides } from "@/lib/service-guides";
import mobile from "@/assets/work-mobile.jpg";
import ai from "@/assets/work-ai.jpg";

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: ({ loaderData, params }) => {
    const service = loaderData?.services.find(s => s.slug === params.slug);
    return { meta: seo(`${service?.title ?? "Service unavailable"} — Adriforge`, service?.summary ?? "Senior engineering services for European businesses.") };
  },
  component: Page,
});

function Page() {
  const c = useCopy();
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(siteContentQuery);
  const service = data.services.find(s => s.slug === slug);
  const guide = serviceGuides[slug];
  if (!service) return <PageHero eyebrow={c("Adriforge")} title={c("Service unavailable")} sub={c("Please contact us to discuss your project.")} />;
  return (
    <>
      <PageHero eyebrow={c("Adriforge / Services")} title={c(service.title)} sub={c(service.summary)} />
      <section className="container-x pb-16"><img src={slug === "mobile-app-development" ? mobile : ai} alt={c(`${service.title} illustrative product concept`)} className="aspect-[16/9] max-h-[540px] w-full object-cover" /><p className="mt-3 text-xs text-muted-foreground">{c("Illustrative product concept")}</p><p className="mt-10 max-w-3xl text-lg leading-8 text-muted-foreground">{c(service.details)}</p></section>
      {guide && <><EditorialSection number="01" label="Scope & deliverables" title={c(guide.focus)}><Deliverables items={guide.deliverables} /></EditorialSection><section className="bg-secondary"><EditorialSection number="02" label="Technical toolkit" title={c("Technology follows the problem.")}><p className="mb-8 max-w-2xl text-sm leading-7 text-muted-foreground">{c("The final stack is chosen for your requirements, constraints and team. These are technologies and practices we can discuss during discovery.")}</p><ul className="grid gap-5 sm:grid-cols-3">{guide.technology.map(item => <li key={item} className="border-t border-border pt-5 text-lg">{c(item)}</li>)}</ul></EditorialSection></section><EditorialSection number="03" label="Delivery" title={c("From discovery to a working system.")}><DeliveryProcess /></EditorialSection><EditorialSection number="04" label="Questions" title={c("The details matter.")}><AgencyFAQ items={guide.questions} /></EditorialSection></>}
      <section className="container-x border-t border-border py-20"><h2 className="mb-8 text-4xl">{c("Discuss your project")}</h2><LeadForm defaultService={service.title} /></section>
    </>
  );
}
