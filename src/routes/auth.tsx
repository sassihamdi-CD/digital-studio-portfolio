import { useCopy } from "@/lib/i18n";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { seo } from "@/lib/seo";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/auth")({ head: () => ({ meta: seo("Owner sign-in — Adriforge", "Private website management for Adriforge.") }), component: Auth });
function Auth() {
  const c = useCopy();
  const navigate = useNavigate();
  const [signup, setSignup] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => { if (active && data.user) navigate({ to: "/admin" }); });
    return () => { active = false; };
  }, [navigate]);
  async function social(provider: "google" | "lovable") {
    setBusy(true); setMessage("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) throw result.error;
      const { data } = await supabase.auth.getUser();
      if (data.user) await navigate({ to: "/admin" });
    } catch { setMessage("Sign-in could not be completed. Please try again."); }
    finally { setBusy(false); }
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMessage("");
    const form = new FormData(e.currentTarget);
    const credentials = { email: String(form.get("email")), password: String(form.get("password")) };
    try {
      if (signup) {
        const { error } = await supabase.auth.signUp({ ...credentials, options: { emailRedirectTo: `${window.location.origin}/auth` } });
        if (error) throw error;
        setMessage("Check your email to confirm your account, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword(credentials);
        if (error) throw error;
        await navigate({ to: "/admin" });
      }
    } catch { setMessage("Unable to continue. Check your email and password, or try again later."); }
    finally { setBusy(false); }
  }
  return <section className="container-x py-24"><div className="mx-auto max-w-md"><p className="eyebrow">{c("Adriforge / Private")}</p><h1 className="mt-5 text-5xl">{c(signup ? "Create owner account" : "Welcome back")}</h1><div className="mt-8 grid gap-3"><Button variant="outline" disabled={busy} onClick={() => social("google")}>{c("Continue with Google")}</Button><Button variant="outline" disabled={busy} onClick={() => social("lovable")}>{c("Sign in with Lovable")}</Button></div><form onSubmit={submit} className="mt-10 space-y-5"><label className="block text-sm">{c("Email")}<Input name="email" type="email" autoComplete="email" required className="mt-2" /></label><label className="block text-sm">{c("Password")}<Input name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} minLength={8} required className="mt-2" /></label><Button disabled={busy} type="submit" className="w-full">{c(busy ? "Please wait…" : signup ? "Create account" : "Sign in")}</Button></form>{message && <p role="status" className="mt-5 text-sm">{c(message)}</p>}<Button variant="link" onClick={() => { setSignup(!signup); setMessage(""); }} className="mt-5 px-0">{c(signup ? "Already have an account? Sign in" : "Create owner account")}</Button><p className="mt-4"><Link to="/" className="text-sm underline">{c("Back to website")}</Link></p></div></section>;
}