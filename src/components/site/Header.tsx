import { useCopy } from "@/lib/i18n";
import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useT, type Lang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export function Header() {
  const c = useCopy();
  const { t, lang, setLang } = useT();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  const links = [
    { to: "/services", label: t("nav_services") },
    { to: "/work", label: t("nav_work") },
    { to: "/technologies", label: c("Technologies") },
    { to: "/approach", label: c("Approach") },
    { to: "/about", label: t("nav_about") },
    { to: "/sassi-hamdi", label: t("nav_founder") },
    { to: "/contact", label: t("nav_contact") },
  ] as const;
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-semibold">{c("Adriforge")}<span className="text-accent">.</span></Link>
        <nav aria-label={c("Main navigation")} className="hidden items-center gap-5 text-xs xl:text-sm lg:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="link-line py-2 text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>{c(l.label)}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden gap-1 text-xs sm:flex">
            {(["en", "it", "fr"] as Lang[]).map((l) => (
              <Button variant="ghost" size="sm" key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`px-1.5 uppercase ${lang === l ? "text-foreground" : "text-muted-foreground"}`}>{c(l)}</Button>
            ))}
          </div>
          <Button asChild className="hidden h-auto whitespace-normal rounded-full py-2.5 xl:inline-flex"><Link to="/contact">{c("Discuss your project")}</Link></Button>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label={c("Menu")} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" aria-label={c("Mobile navigation")} className="mobile-navigation absolute inset-x-0 top-16 border-b border-border bg-background lg:hidden">
          <div className="container-x flex flex-col py-5">
            <p className="eyebrow mb-4">{c("Adriforge / Explore")}</p>
            {links.map((l, i) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} activeProps={{ className: "text-accent" }} className="flex items-center gap-4 border-t border-border py-4 font-serif text-3xl"><span className="font-sans text-xs text-muted-foreground">0{c(i + 1)}</span><span className="flex-1">{c(l.label)}</span><ArrowUpRight className="size-5" /></Link>
            ))}
            <div className="mt-3 flex gap-3 text-sm">
              {(["en", "it", "fr"] as Lang[]).map((l) => (
                <Button variant="ghost" size="sm" key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`uppercase ${lang === l ? "text-foreground" : "text-muted-foreground"}`}>{c(l)}</Button>
              ))}
            </div>
            <Button asChild className="mt-4 h-auto whitespace-normal rounded-full py-4"><Link to="/contact" onClick={() => setOpen(false)}>{c("Discuss your project")}<ArrowUpRight /></Link></Button>
          </div>
        </nav>
      )}
    </header>
  );
}
