import { useCopy } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight, ArrowDown, Check } from "lucide-react";
import { siteContentQuery } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/site/LeadForm";
import { ServiceList, ProjectList } from "@/components/site/ContentLists";
import team from "@/assets/hero-team.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: seo("Adriforge — Senior software & AI engineering in Italy", "A team of four senior engineers building mobile apps, SaaS, AI and cloud platforms for European businesses. Start your B2B project with Adriforge.") }),
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  component: Index,
});
function Index() {
  const c = useCopy();
  const { t, lang } = useT();
  const { data } = useSuspenseQuery(siteContentQuery);
  const copy = {
    en: { label: "Independent engineering studio · Italy / Europe", heading: "Good ideas.\nGreat engineering.", studio: "A small team. A senior mindset.", note: "Four senior engineers. One accountable team. We work directly with you, from the first architecture decision to the next production release.", services: "From first idea to production.", work: "A look at what we build.", sample: "AI projects built by Sassi Hamdi — explore the challenges and solutions.", discover: "Meet the studio", process: ["Define the right problem", "Build with you", "Launch. Improve. Repeat."] },
    it: { label: "Studio indipendente di ingegneria · Italia / Europa", heading: "Buone idee.\nGrande ingegneria.", studio: "Un piccolo team. Un approccio senior.", note: "Quattro ingegneri senior. Un unico team responsabile. Lavoriamo direttamente con te, dall’architettura al rilascio in produzione.", services: "Dall’idea alla produzione.", work: "Ecco cosa realizziamo.", sample: "Progetti AI realizzati da Sassi Hamdi — scopri sfide e soluzioni.", discover: "Scopri lo studio", process: ["Definiamo il problema", "Costruiamo insieme", "Lanciamo e miglioriamo"] },
    fr: { label: "Studio indépendant d’ingénierie · Italie / Europe", heading: "De bonnes idées.\nUne ingénierie solide.", studio: "Une petite équipe. Une approche senior.", note: "Quatre ingénieurs seniors. Une équipe responsable. Nous travaillons directement avec vous, de l’architecture à la mise en production.", services: "De l’idée à la production.", work: "Un aperçu de nos projets.", sample: "Projets IA réalisés par Sassi Hamdi — découvrez les défis et les solutions.", discover: "Découvrir le studio", process: ["Définir le bon problème", "Construire ensemble", "Lancer et améliorer"] },
  }[lang];
  return <>
    <section className="home-cover relative isolate overflow-hidden bg-ink text-ink-foreground">
      <img src={team} alt={c("Illustrative engineering studio in Italy")} className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
      {data.settings["hero_video_url"] && <video src={data.settings["hero_video_url"]} poster={team} autoPlay muted loop playsInline aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden" />}
      <div className="absolute inset-0 -z-10 bg-ink/65" />
      <div className="container-x flex h-full flex-col justify-between py-10 md:py-14">
        <div className="flex items-center justify-between gap-4 text-xs"><span>{c(copy.label)}</span><span className="hidden sm:block">{c("EST. IN ANCONA")}</span></div>
        <div className="py-12"><p className="mb-5 font-serif text-3xl">{c("Adriforge")}<span className="text-accent">.</span></p><h1 className="max-w-4xl whitespace-pre-line text-5xl sm:text-7xl lg:text-8xl animate-rise">{c(copy.heading)}</h1><p className="mt-7 max-w-xl text-sm leading-relaxed text-ink-foreground/80 md:text-base">{c(t("hero_sub"))}</p><Button asChild className="mt-8 h-auto whitespace-normal rounded-full bg-ink-foreground px-6 py-4 text-ink hover:bg-ink-foreground/90"><Link to="/contact">{c(t("cta_call"))}<ArrowUpRight /></Link></Button></div>
        <div className="flex justify-between border-t border-ink-foreground/30 pt-5 text-xs"><span>{c("Mobile · Web · AI · Cloud")}</span><ArrowDown className="size-4" /></div>
      </div>
    </section>
    <section className="border-b border-border"><div className="container-x grid gap-5 py-7 text-xs sm:grid-cols-2 lg:grid-cols-4">{(["trust_1", "trust_2", "trust_3", "trust_4"] as const).map(k => <p key={k} className="flex items-center gap-3"><Check className="size-4 text-accent" />{c(t(k))}</p>)}</div></section>
    <section className="container-x py-20 md:py-28"><div className="mb-12 grid gap-6 md:grid-cols-2"><p className="eyebrow">01 / {c(t("services_title"))}</p><h2 className="max-w-lg text-4xl md:text-6xl">{c(copy.services)}</h2></div><ServiceList services={data.services} /></section>
    <section className="bg-secondary py-20 md:py-24"><div className="container-x"><div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">02 / {c(t("work_title"))}</p><h2 className="mt-5 text-4xl md:text-6xl">{c(copy.work)}</h2><p className="mt-5 text-xs text-muted-foreground">{c(copy.sample)}</p></div><Button asChild variant="outline" className="rounded-full"><Link to="/work">{c(t("nav_work"))}<ArrowUpRight /></Link></Button></div><ProjectList projects={data.projects.filter(p => p.featured).slice(0, 2)} /></div></section>
    <section className="container-x grid gap-12 py-24 md:grid-cols-2"><div><p className="eyebrow">03 / {c(t("nav_about"))}</p><h2 className="mt-6 max-w-lg text-4xl md:text-6xl">{c(copy.studio)}</h2></div><div><p className="max-w-lg text-lg leading-relaxed text-muted-foreground">{c(copy.note)}</p><div className="my-9 flex gap-14 border-y border-border py-6"><div><p className="font-serif text-5xl">04</p><p className="mt-2 text-xs">{c("Senior engineers")}</p></div><div><p className="font-serif text-5xl">{c("B2B")}</p><p className="mt-2 text-xs">{c("Italy & Europe")}</p></div></div><Button asChild variant="link" className="px-0"><Link to="/about">{c(copy.discover)}<ArrowUpRight /></Link></Button></div></section>
    <section className="bg-ink py-20 text-ink-foreground"><div className="container-x"><p className="eyebrow text-ink-foreground/60">04 / {c(t("process_title"))}</p><div className="mt-10 grid gap-10 md:grid-cols-3">{copy.process.map((label, i) => <div key={label} className="border-t border-ink-foreground/25 pt-5"><p className="font-serif text-5xl text-accent">0{c(i + 1)}</p><h3 className="mt-6 text-3xl">{c(label)}</h3></div>)}</div></div></section>
    <section className="container-x grid gap-12 py-24 md:grid-cols-[1fr_1.2fr]"><div><p className="eyebrow">{c("Let’s talk")}</p><h2 className="mt-5 text-5xl md:text-6xl">{c(t("final_title"))}</h2><p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">{c(t("final_sub"))}</p>{data.settings["contact_email"] && <a className="mt-8 inline-block break-all text-sm underline underline-offset-4" href={`mailto:${data.settings["contact_email"]}`}>{c(data.settings["contact_email"])}</a>}</div><LeadForm /></section>
  </>;
}
