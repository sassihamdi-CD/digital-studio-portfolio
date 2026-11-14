import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useT, type Lang } from "@/lib/i18n";

export function Header() {
  const { t, lang, setLang } = useT();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/services", label: t("nav_services") },
    { to: "/work", label: t("nav_work") },
    { to: "/about", label: t("nav_about") },
    { to: "/sassi-hamdi", label: t("nav_founder") },
    { to: "/contact", label: t("nav_contact") },
  ] as const;
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="font-serif text-2xl tracking-tight">Adriforge<span className="text-accent">.</span></Link>
        <nav className="hidden items-center gap-8 text-sm lg:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden gap-1 text-xs sm:flex">
            {(["en", "it", "fr"] as Lang[]).map((l) => (
              <button key={l} onClick={() => setLang(l)} className={`px-1.5 py-1 uppercase ${lang === l ? "text-foreground" : "text-muted-foreground"}`}>{l}</button>
            ))}
          </div>
          <Link to="/contact" className="hidden bg-primary px-4 py-2.5 text-sm text-primary-foreground transition-opacity hover:opacity-85 md:inline-block">{t("cta_call")}</Link>
          <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="container-x flex flex-col py-4">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-3 font-serif text-2xl">{l.label}</Link>
            ))}
            <div className="mt-3 flex gap-3 text-sm">
              {(["en", "it", "fr"] as Lang[]).map((l) => (
                <button key={l} onClick={() => setLang(l)} className={`uppercase ${lang === l ? "text-foreground" : "text-muted-foreground"}`}>{l}</button>
              ))}
            </div>
            <Link to="/contact" onClick={() => setOpen(false)} className="mt-4 bg-primary px-4 py-3 text-center text-sm text-primary-foreground">{t("cta_call")}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
