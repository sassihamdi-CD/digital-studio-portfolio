import { useCopy } from "@/lib/i18n";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

type Gtag = (...a: unknown[]) => void;

export function CookieBanner() {
  const c = useCopy();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const c = localStorage.getItem("consent");
    if (!c) setShow(true);
    else apply(c === "granted");
  }, []);
  function apply(granted: boolean) {
    const g = (window as unknown as { gtag?: Gtag }).gtag;
    g?.("consent", "update", {
      ad_storage: granted ? "granted" : "denied",
      ad_user_data: granted ? "granted" : "denied",
      ad_personalization: granted ? "granted" : "denied",
      analytics_storage: granted ? "granted" : "denied",
    });
  }
  function choose(granted: boolean) {
    localStorage.setItem("consent", granted ? "granted" : "denied");
    apply(granted);
    setShow(false);
  }
  if (!show) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-50 border border-border bg-card p-5 shadow-lg md:left-auto md:right-6 md:bottom-6 md:max-w-md">
      <p className="text-sm text-muted-foreground">{c("We use essential cookies to run this site and, with your consent, advertising and analytics cookies (Google) to measure our campaigns.")}<Link to="/cookies" className="underline">{c("Cookie Policy")}</Link>
      </p>
      <div className="mt-4 flex gap-2">
        <Button variant="outline" onClick={() => choose(false)} className="flex-1">{c("Reject")}</Button>
        <Button onClick={() => choose(true)} className="flex-1">{c("Accept")}</Button>
      </div>
    </div>
  );
}
