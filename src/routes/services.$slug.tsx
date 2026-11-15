import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import { siteContentQuery } from "@/lib/content";
import { useSuspenseQuery } from "@tanstack/react-query";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: ({ loaderData, params }) => {
    const service = loaderData?.services.find(s => s.slug === params.slug);
    return { meta: seo(`${service?.title ?? "Service unavailable"} — Adriforge`, service?.summary ?? "Senior engineering services for European businesses.") };
  },
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(siteContentQuery);
  const service = data.services.find(s => s.slug === slug);
  if (!service) return <PageHero eyebrow="Adriforge" title="Service unavailable" sub="Please contact us to discuss your project." />;
  return (
    <>
      <PageHero eyebrow="Adriforge / Services" title={service.title} sub={service.summary} />
      <section className="container-x pb-24"><p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{service.details}</p><div className="mt-12 grid gap-8 border-y border-border py-8 md:grid-cols-3">{["A clear B2B agreement", "Direct access to senior engineers", "Delivery and ongoing support"].map(text => <p key={text}>{text}</p>)}</div><h2 className="mb-8 mt-20 text-4xl">Discuss your project</h2><LeadForm defaultService={service.title} /></section>
    </>
  );
}
