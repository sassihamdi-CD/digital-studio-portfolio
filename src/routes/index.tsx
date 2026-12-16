import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowUpRight, ArrowDown, Check, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { siteContentQuery } from '@/lib/content';
import { useCopy, useT } from '@/lib/i18n';
import { seo } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import { ServiceList, ProjectList } from '@/components/site/ContentLists';
import { TechnologyLogos } from '@/components/site/TechnologyLogos';
import { DeliveryProcess, Engagements, EditorialSection, AgencyCTA } from '@/components/site/AgencySections';
import team from '@/assets/hero-team.jpg';
import heroVideo from '@/assets/hero-forge.mp4.asset.json';
import heroPoster from '@/assets/hero-forge-poster.webp.asset.json';
export const Route = createFileRoute('/')({
 head: () => ({ meta: seo('Adriforge — Senior software & AI engineering in Italy', 'A team of four senior engineers building mobile apps, SaaS, AI and cloud platforms for European businesses. Start your B2B project with Adriforge.') }),
 loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery), component: Index,
});
function Index() {
 const c = useCopy(); const { t } = useT(); const { data } = useSuspenseQuery(siteContentQuery);
 const video = useRef<HTMLVideoElement>(null); const [paused, setPaused] = useState(false);
 useEffect(() => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); const sync = () => setPaused(media.matches); sync(); media.addEventListener('change', sync); return () => media.removeEventListener('change', sync); }, []);
 useEffect(() => { if (paused) video.current?.pause(); else video.current?.play().catch(() => setPaused(true)); }, [paused]);
 return <>
 <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
   <img src={heroPoster.url} alt="" fetchPriority="high" width={1280} height={720} className="absolute inset-0 -z-20 h-full w-full object-cover object-right" />
   <video ref={video} src={data.settings['hero_video_url'] || heroVideo.url} poster={heroPoster.url} autoPlay muted loop playsInline aria-hidden="true" preload="metadata" className="absolute inset-0 -z-20 h-full w-full object-cover object-right motion-reduce:hidden" />
   <div className="absolute inset-0 -z-10 bg-ink/65" />
   <div className="container-x relative flex min-h-[580px] flex-col justify-between py-10 md:min-h-[680px] md:py-14">
    <div className="flex items-center gap-3"><span className="size-1.5 rounded-full bg-accent" /><p className="eyebrow text-ink-foreground/80">{c('Independent engineering studio · Italy / Europe')}</p></div>
    <div className="py-12 md:py-16"><p className="animate-rise mb-5 text-xl font-medium">Adriforge<span className="text-accent">.</span></p><h1 className="animate-rise max-w-4xl text-5xl font-light leading-[1.06] sm:text-6xl lg:text-7xl">{c('Senior engineering.')}<br /><span className="text-ink-foreground/70">{c('Real business impact.')}</span></h1><p className="animate-rise mt-7 max-w-xl text-base leading-7 text-ink-foreground/75">{t('hero_sub')}</p><div className="animate-rise mt-9 flex flex-wrap gap-3"><Button asChild size="lg" className="h-auto whitespace-normal py-4"><Link to="/contact">{c('Discuss your project')}<ArrowUpRight /></Link></Button><Button asChild variant="outline" size="lg" className="h-auto whitespace-normal py-4"><Link to="/work">{c('Explore our work')}<ArrowUpRight /></Link></Button></div></div>
    <div className="flex items-center justify-between gap-4 border-t border-ink-foreground/20 pt-5"><p className="eyebrow text-ink-foreground/70">{c('Mobile · Web · AI · Cloud')}</p><div className="flex items-center gap-5"><span className="hidden text-xs text-ink-foreground/60 sm:block">{c('Scroll to explore')}</span><ArrowDown className="size-4 text-accent" /><Button variant="ghost" size="icon" aria-label={c(paused ? 'Play background video' : 'Pause background video')} onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />}</Button></div></div>
   </div>
 </section>
 <section className="border-b border-border"><div className="container-x grid gap-5 py-8 text-xs sm:grid-cols-2 lg:grid-cols-4">{['Four senior engineers', 'Direct collaboration', 'Italy & Europe', 'Clear B2B agreements'].map(label => <p key={label} className="flex items-center gap-3 text-muted-foreground"><Check className="size-4 text-accent" />{c(label)}</p>)}</div></section>
 <section className="container-x py-20 md:py-28"><div className="reveal mb-12 grid gap-6 md:grid-cols-2"><p className="eyebrow">01 / {c('Engineering capabilities')}</p><div><h2 className="text-4xl md:text-5xl">{c('From first idea to production.')}</h2><p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">{c('One senior team for the applications, intelligence and infrastructure your business needs.')}</p></div></div><ServiceList services={data.services} /></section>
 <TechnologyLogos />
 <section className="border-b border-border bg-secondary py-20 md:py-28"><div className="container-x"><div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">02 / {c(t('work_title'))}</p><h2 className="mt-5 text-4xl md:text-5xl">{c('Built to solve real problems.')}</h2><p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">{c('AI projects built by Sassi Hamdi — explore the challenges and solutions.')}</p></div><Button asChild variant="outline"><Link to="/work">{c('All projects')}<ArrowUpRight /></Link></Button></div><ProjectList projects={data.projects.filter(p => p.featured).slice(0, 2)} /></div></section>
 <section className="container-x grid items-center gap-12 py-24 md:grid-cols-2"><div className="reveal"><p className="eyebrow">03 / {c('The studio')}</p><h2 className="mt-6 max-w-lg text-4xl md:text-5xl">{c('A small team. A senior mindset.')}</h2><p className="mt-6 text-base leading-7 text-muted-foreground">{c('Four senior engineers. One accountable team. We work directly with you, from the first architecture decision to the next production release.')}</p><div className="my-8 flex gap-12 border-y border-border py-6"><div><p className="text-4xl font-light">04</p><p className="mt-2 text-xs text-muted-foreground">{c('Senior engineers')}</p></div><div><p className="text-4xl font-light">B2B</p><p className="mt-2 text-xs text-muted-foreground">{c('Italy & Europe')}</p></div></div><Button asChild variant="outline"><Link to="/about">{c('Meet the studio')}<ArrowUpRight /></Link></Button></div><div className="reveal"><img src={team} alt={c('Illustrative engineering team workspace')} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" /><p className="mt-3 text-xs text-muted-foreground">{c('AI-generated studio image · team photos coming soon')}</p></div></section>
 <EditorialSection number="04" label="Delivery approach" title="A process that makes progress visible."><DeliveryProcess /><Button asChild variant="outline" className="mt-10"><Link to="/approach">{c('Our delivery approach')}<ArrowUpRight /></Link></Button></EditorialSection>
 <EditorialSection number="05" label="Ways to work together" title="The right team. The right engagement."><Engagements /></EditorialSection>
 <AgencyCTA />
 </>;
}
