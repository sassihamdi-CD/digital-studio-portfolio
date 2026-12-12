import { useCopy } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { business } from "@/lib/business";

export function Footer() {
  const c = useCopy();
  return (
    <footer className="border-t border-border bg-ink text-ink-foreground">
      <div className="container-x grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-4xl font-medium">{c("Adriforge")}<span className="text-accent">.</span></p>
          <p className="mt-4 max-w-sm text-sm opacity-70">{c("Senior software, AI and cloud engineering from Italy for companies across Europe.")}</p>
          <p className="mt-6 text-sm opacity-70">{c("Ancona (HQ) · Milano · Roma · Bologna")}</p>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-4 !text-ink-foreground/60">{c("Services")}</p>
          <ul className="space-y-2 opacity-80">
            <li><Link to="/services/$slug" params={{ slug: "mobile-app-development" }}>{c("Mobile apps")}</Link></li>
            <li><Link to="/services/$slug" params={{ slug: "web-apps-saas" }}>{c("Web apps & SaaS")}</Link></li>
            <li><Link to="/services/$slug" params={{ slug: "ai-automation" }}>{c("AI & machine learning")}</Link></li>
            <li><Link to="/services/$slug" params={{ slug: "cloud-devops-consulting" }}>{c("Cloud & DevOps")}</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-4 !text-ink-foreground/60">{c("Company")}</p>
          <ul className="space-y-2 opacity-80">
            <li><Link to="/technologies">{c("Technologies")}</Link></li>
            <li><Link to="/approach">{c("Approach")}</Link></li>
            <li><Link to="/about">{c("Studio")}</Link></li>
            <li><Link to="/sassi-hamdi">{c("Founder")}</Link></li>
            <li><Link to="/contact">{c("Contact")}</Link></li>
            <li><Link to="/privacy">{c("Privacy Policy")}</Link></li>
            <li><Link to="/cookies">{c("Cookie Policy")}</Link></li>
            <li><Link to="/legal">{c("Legal notice")}</Link></li>
            <li><Link to="/admin">{c("Owner area")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t border-ink-foreground/15 py-6 text-xs opacity-60 md:flex-row">
        <p>© {c(new Date().getFullYear())}{c("Adriforge —")}{c(business.owner)}{c("· P.IVA")}{c(business.vatNumber)}{c("· Ancona, Italia")}</p>
        <p>{c("Italian B2B engineering & consulting")}</p>
      </div>
    </footer>
  );
}
