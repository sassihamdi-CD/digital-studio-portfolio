import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";

export function PageMotion({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(el => { el.classList.add("reveal-ready"); observer.observe(el); });
    return () => observer.disconnect();
  }, [pathname]);
  return <div key={pathname} className="page-enter">{children}</div>;
}