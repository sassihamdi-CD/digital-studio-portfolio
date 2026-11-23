import { useCopy } from "@/lib/i18n";
import { Link, createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { AgencyCTA, EditorialSection } from "@/components/site/AgencySections";
import { siteContentQuery } from "@/lib/content";
import { getCaseStudy } from "@/lib/case-studies";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/work_/$projectId")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(siteContentQuery);
    if (!data.projects.some(p => p.id === params.projectId)) throw notFound();
    return data;
  },
  head: ({ loaderData, params }) => {
    const project = loaderData?.projects.find(p => p.id === params.projectId);
    const image = project?.image_url;
    return { meta: [...seo(`${project?.title ?? "Project unavailable"} — Adriforge`, project ? `Challenge, solution, technologies and outcome evidence for ${project.title}, described by Sassi Hamdi.` : "Explore Adriforge's engineering project showcase."), ...(image?.startsWith("https://") ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : [])] };
  },
  component: CaseStudyPage,
  notFoundComponent: () => { const c = useCopy(); return <><PageHero eyebrow="Adriforge / Work" title="Project unavailable" sub="This project is no longer in the showcase." /><div className="container-x pb-20"><Button asChild variant="outline"><Link to="/work"><ArrowLeft />{c("Back to work")}</Link></Button></div></>; },
  errorComponent: ({ reset }) => {
    const c = useCopy();
    const router = useRouter();
    return <><PageHero eyebrow="Adriforge / Work" title="This project couldn’t load" sub="Please try again to load the project story." /><div className="container-x pb-20"><Button onClick={async () => { await router.invalidate(); reset(); }}>{c("Try again")}</Button></div></>;
  },
});

function CaseStudyPage() {
  const c = useCopy();
  const { projectId } = Route.useParams();
  const { data } = useSuspenseQuery(siteContentQuery);
  const project = data.projects.find(p => p.id === projectId);
  if (!project) return null;
  const study = getCaseStudy(project);
  const isReal = study.status === "founder-reported";
  const next = data.projects[(data.projects.findIndex(p => p.id === projectId) + 1) % data.projects.length];
  return <>
    <div className="container-x pt-10"><Button asChild variant="link" className="h-auto p-0 text-muted-foreground"><Link to="/work"><ArrowLeft />{c("All projects")}</Link></Button></div>
    <PageHero eyebrow={c(`Adriforge / ${project.category} / ${isReal ? "Case study" : "Concept study"}`)} title={c(project.title)} sub={c(project.summary)} />
    <section className="container-x pb-16">
      <div className="mb-8 grid gap-6 border-y border-border py-6 sm:grid-cols-3"><div><p className="eyebrow">{c("Discipline")}</p><p className="mt-3">{c(project.category)}</p></div><div><p className="eyebrow">{c("Project status")}</p><p className="mt-3">{c(isReal ? "Built · founder-reported" : "Illustrative concept")}</p></div><div><p className="eyebrow">{c("Measured results")}</p><p className="mt-3">{c("Not yet verified")}</p></div></div>
      {project.video_url ? <video controls playsInline preload="metadata" src={project.video_url} poster={project.image_url ?? study.image} className="aspect-[4/3] max-h-[760px] w-full bg-secondary object-contain" /> : <img src={project.image_url || study.image} alt={c(`${project.title} — illustrative product visual`)} className="aspect-[4/3] max-h-[760px] w-full object-contain" />}
      <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">{c(isReal ? "Project account supplied by Sassi Hamdi. Client identities and independent performance evidence are not published. " : "Illustrative project concept; no delivered results are claimed. " )} {c(!project.image_url && !project.video_url ? "AI-generated project illustration, not a screenshot of this product. On-screen names, figures and interface details are illustrative." : "")}</p>
    </section>
    <EditorialSection number="01" label="The challenge" title={c("The problem worth solving.")}><p className="max-w-3xl text-lg leading-8 text-muted-foreground md:ml-auto">{c(study.challenge)}</p></EditorialSection>
    <EditorialSection number="02" label="The solution" title={c("From complexity to a clear system.")}><div className="grid gap-10 md:grid-cols-3">{study.solution.map(([title, text], i) => <article key={title} className="reveal border-t border-border pt-6"><p className="text-sm text-accent">0{c(i + 1)}</p><h3 className="mt-5 text-3xl">{c(title)}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{c(text)}</p></article>)}</div></EditorialSection>
    <section className="bg-secondary"><EditorialSection number="03" label={isReal ? "Technologies & integrations" : "Proposed technologies"} title={c("The tools behind the approach.")}>{study.technologies.length === 0 && <p className="text-sm text-muted-foreground">{c("Implementation details have not been supplied.")}</p>}<ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{study.technologies.map(([name, role]) => <li key={name} className="reveal border-t border-border pt-5"><p className="font-medium">{c(name)}</p><p className="mt-3 text-sm leading-6 text-muted-foreground">{c(role)}</p></li>)}</ul></EditorialSection></section>
    <EditorialSection number="04" label="Delivered capabilities" title={c("What the system brings together.")}><div className="grid gap-10 md:grid-cols-3">{study.delivered.map(([name, detail]) => <article key={name} className="reveal border-t border-border pt-6"><h3 className="text-3xl">{c(name)}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{c(detail)}</p></article>)}</div>{study.languageCount && <p className="mt-10 border-t border-border pt-6 text-sm"><span className="mr-3 font-serif text-5xl text-accent">{c(study.languageCount)}</span>{c("Supported languages, as reported by Sassi Hamdi")}</p>}</EditorialSection>
    <EditorialSection number="05" label="Measurable outcomes" title={c("Capabilities are clear. Impact needs evidence.")}><p className="mb-10 max-w-2xl text-sm leading-7 text-muted-foreground">{c("The capabilities above describe the work built. No measured before-and-after results have been supplied. The following indicators outline how impact could be evaluated; they are not achieved results.")}</p><div className="grid gap-10 md:grid-cols-3">{study.measurements.map(([name, method]) => <article key={name} className="reveal border-t border-border pt-6"><p className="eyebrow">{c("Suggested measurement")}</p><h3 className="mt-5 text-3xl">{c(name)}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{c(method)}</p><p className="mt-6 text-sm font-medium text-accent">{c("Measured result: not supplied")}</p></article>)}</div></EditorialSection>
    {study.planning && <section className="bg-secondary"><EditorialSection number="06" label="Illustrative planning scenario · not actual results" title={c("What a future pilot could aim for.")}><p className="mb-10 max-w-3xl text-sm leading-7 text-muted-foreground">{c("These example targets and time ranges are hypothetical planning figures, not measured results, past delivery times, validated estimates or guarantees. A new engagement requires discovery, baseline measurements and an agreed scope.")}</p><div className="grid gap-10 md:grid-cols-3">{study.planning.targets.map(([value, context]) => <article key={context} className="reveal border-t border-border pt-6"><p className="eyebrow">{c("Illustrative target")}</p><p className="mt-5 font-serif text-4xl text-accent">{c(value)}</p><p className="mt-4 text-sm leading-7 text-muted-foreground">{c(context)}</p></article>)}</div><div className="mt-12 grid gap-6 border-t border-border pt-8 md:grid-cols-2"><div><p className="eyebrow">{c("Illustrative pilot time range")}</p><p className="mt-5 font-serif text-4xl">{c(study.planning.deliveryRange)}</p></div><p className="text-sm leading-7 text-muted-foreground">{c(study.planning.scope)} {c("This is not the time taken to build the original project. Integration access, data readiness and approval requirements can change the scope and schedule.")}</p></div></EditorialSection></section>}
    {next && next.id !== project.id && <section className="container-x border-t border-border py-16"><p className="eyebrow">{c("Next project")}</p><Link to="/work/$projectId" params={{ projectId: next.id }} className="group mt-6 flex items-center justify-between gap-6"><h2 className="break-words text-4xl md:text-6xl">{c(next.title)}</h2><ArrowRight className="size-8 shrink-0 text-accent transition-transform group-hover:translate-x-2" /></Link></section>}
    <AgencyCTA title={c("Have a similar challenge?")} />
  </>;
}
