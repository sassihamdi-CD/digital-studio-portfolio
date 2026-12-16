import { siReact, siTypescript, siPython, siPostgresql, siFlutter, siGooglecloud, siTerraform, siKubernetes, siLanggraph, siModelcontextprotocol, siDocker, siNodedotjs, siAnthropic, siOllama, type SimpleIcon } from 'simple-icons';
import { useCopy } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
export const technologies = [siReact, siTypescript, siPython, siPostgresql, siFlutter, siNodedotjs, siLanggraph, siModelcontextprotocol, siAnthropic, siOllama, siDocker, siKubernetes, siTerraform, siGooglecloud];
export function TechnologyLogo({ icon, wrap = false }: { icon: SimpleIcon; wrap?: boolean }) {
  return <span className="flex min-w-0 items-center gap-3"><svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0 fill-current"><path d={icon.path} /></svg><span className={`${wrap ? 'min-w-0' : 'whitespace-nowrap'} text-sm font-medium`}>{icon.title}</span></span>;
}
export function TechnologyLogos() {
  const c = useCopy(); const [paused, setPaused] = useState(false);
  useEffect(() => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); const sync = () => setPaused(media.matches); sync(); media.addEventListener('change', sync); return () => media.removeEventListener('change', sync); }, []);
  return <section className="border-y border-border py-10"><div className="container-x mb-7 flex items-center justify-between gap-4"><p className="eyebrow">{c('Our engineering toolkit')}</p><Button variant="ghost" size="icon" aria-label={c(paused ? 'Play animation' : 'Pause animation')} onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />}</Button></div><div className="marquee"><div className={`marquee-track ${paused ? '[animation-play-state:paused]' : ''}`}>{[0, 1].map(n => <div key={n} aria-hidden={n === 1} className="flex gap-3 pr-3">{technologies.map(icon => <div key={icon.slug} className="rounded-lg border border-border bg-card px-6 py-5 text-muted-foreground"><TechnologyLogo icon={icon} /></div>)}</div>)}</div></div></section>;
}
