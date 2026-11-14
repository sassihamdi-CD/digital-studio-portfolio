import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { LeadForm } from "@/components/site/LeadForm";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: seo("Contact Adriforge — Start your project", "Send a project brief and get a written reply from a senior engineer within one business day.") }),
  component: () => (
    <>
      <PageHero eyebrow="Contact" title="Start your project" sub="Reply from a senior engineer within one business day." />
      <section className="container-x pb-24"><LeadForm /></section>
    </>
  ),
});
