import { useCopy } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EditorialSection({ number, label, title, children }: { number: string; label: string; title: string; children: React.ReactNode }) {
  const c = useCopy();
  return <section className="container-x border-t border-border py-16 md:py-24"><div className="mb-12 grid gap-6 md:grid-cols-[1fr_2fr]"><p className="eyebrow">{c(number)} / {c(label)}</p><h2 className="max-w-3xl text-4xl md:text-6xl">{c(title)}</h2></div>{c(children)}</section>;
}
export function Engagements() {
  const c = useCopy();
  const items = [
    ["Project delivery", "A defined product or milestone", "Discovery, scope and acceptance criteria are agreed together. A senior team takes responsibility for implementation, testing and handover."],
    ["Team extension", "Senior capacity in your team", "Work alongside your product and engineering leads. We align with your delivery rhythm, review process and existing technical standards."],
    ["Technical consulting", "Clarity before commitment", "Review an architecture, evaluate an AI use case or plan a cloud transition. Start with a focused question and leave with actionable recommendations."],
  ];
  return <div className="grid gap-10 md:grid-cols-3">{items.map(([title, sub, text], i) => <article key={title} className="reveal border-t border-border pt-6"><p className="text-sm text-accent">0{c(i + 1)}</p><h3 className="mt-5 text-3xl">{c(title)}</h3><p className="mt-5 text-sm font-medium">{c(sub)}</p><p className="mt-4 text-sm leading-7 text-muted-foreground">{c(text)}</p></article>)}</div>;
}
export function DeliveryProcess() {
  const c = useCopy();
  return <div className="grid gap-8 md:grid-cols-4">{[
    ["Discover", "Business goals, users, constraints and existing systems. We identify what matters before choosing the technology."],
    ["Design", "Prioritised scope, architecture and a practical delivery plan. Trade-offs are made visible, not hidden in estimates."],
    ["Engineer", "Iterative development, code review, automated checks and regular demonstrations of working software."],
    ["Transfer & evolve", "Release preparation, documentation and knowledge transfer, with a support agreement when needed."],
  ].map(([title, text], i) => <div key={title} className="reveal border-t border-border pt-6"><p className="font-serif text-5xl text-accent">0{c(i + 1)}</p><h3 className="mt-6 text-3xl">{c(title)}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{c(text)}</p></div>)}</div>;
}
export function AgencyFAQ({ items }: { items?: [string, string][] }) {
  const c = useCopy();
  const questions = items ?? [
    ["Can we start with a small engagement?", "Yes. A discovery workshop, architecture review or clearly bounded first milestone can establish direction before a larger commitment."],
    ["How is a project estimated?", "We discuss goals, integrations, scope and constraints first. The proposal sets out deliverables, assumptions and the agreed commercial model rather than a generic price list."],
    ["Can you work with our existing engineering team?", "Yes. Team extension and consulting engagements are designed to fit your existing tools, review practices and product priorities."],
    ["Who owns the code and deliverables?", "Ownership, licensing, source access, handover and any third-party dependencies are defined in the B2B agreement before work begins."],
    ["What about confidential information?", "An NDA can be arranged before sharing sensitive materials. Data access and processing responsibilities are agreed for each engagement."],
  ];
  return <div className="max-w-4xl md:ml-auto">{questions.map(([question, answer]) => <details key={question} className="group border-t border-border py-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-medium">{c(question)}<Plus className="size-5 shrink-0 text-accent transition-transform group-open:rotate-45" /></summary><p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">{c(answer)}</p></details>)}</div>;
}
export function AgencyCTA({ title = "Let’s make your next move count." }: { title?: string }) {
  const c = useCopy();
  return <section className="bg-ink py-16 text-ink-foreground md:py-24"><div className="container-x grid items-end gap-10 md:grid-cols-[2fr_1fr]"><div><p className="eyebrow text-ink-foreground/60">{c("Adriforge / Your next project")}</p><h2 className="mt-6 max-w-3xl text-4xl md:text-6xl">{c(title)}</h2><p className="mt-6 max-w-xl text-sm leading-7 text-ink-foreground/70">{c("Tell us where you are, what needs to change and what success looks like. We’ll discuss the right starting point.")}</p></div><Button asChild className="h-auto whitespace-normal rounded-none bg-ink-foreground py-4 text-ink hover:bg-ink-foreground/90"><Link to="/contact">{c("Discuss your project")}<ArrowUpRight /></Link></Button></div></section>;
}
export function Deliverables({ items }: { items: string[] }) {
  const c = useCopy();
  return <ul className="grid gap-5 sm:grid-cols-2">{items.map(item => <li key={item} className="flex items-start gap-3 border-t border-border pt-5 text-sm leading-6"><Check className="mt-1 size-4 shrink-0 text-accent" />{c(item)}</li>)}</ul>;
}