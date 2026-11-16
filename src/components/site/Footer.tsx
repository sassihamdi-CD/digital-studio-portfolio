import { Link } from "@tanstack/react-router";
import { business } from "@/lib/business";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-x grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-4xl">Adriforge<span className="text-accent">.</span></p>
          <p className="mt-4 max-w-sm text-sm opacity-70">Senior software, AI and cloud engineering from Italy for companies across Europe.</p>
          <p className="mt-6 text-sm opacity-70">Ancona (HQ) · Milano · Roma · Bologna</p>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-4 !text-ink-foreground/60">Services</p>
          <ul className="space-y-2 opacity-80">
            <li><Link to="/services/$slug" params={{ slug: "mobile-app-development" }}>Mobile apps</Link></li>
            <li><Link to="/services/$slug" params={{ slug: "web-apps-saas" }}>Web apps & SaaS</Link></li>
            <li><Link to="/services/$slug" params={{ slug: "ai-automation" }}>AI & machine learning</Link></li>
            <li><Link to="/services/$slug" params={{ slug: "cloud-devops-consulting" }}>Cloud & DevOps</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-4 !text-ink-foreground/60">Company</p>
          <ul className="space-y-2 opacity-80">
            <li><Link to="/about">Studio</Link></li>
            <li><Link to="/sassi-hamdi">Founder</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/cookies">Cookie Policy</Link></li>
            <li><Link to="/legal">Legal notice</Link></li>
            <li><Link to="/admin">Owner area</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t border-ink-foreground/15 py-6 text-xs opacity-60 md:flex-row">
        <p>© {new Date().getFullYear()} Adriforge — {business.owner} · P.IVA {business.vatNumber} · Ancona, Italia</p>
        <p>Italian B2B engineering & consulting</p>
      </div>
    </footer>
  );
}
