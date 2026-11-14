import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: seo("Privacy Policy", "How Adriforge collects and protects personal data under GDPR (EU 2016/679).") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Adriforge" title="Privacy Policy" sub="How Adriforge collects and protects personal data under GDPR (EU 2016/679)." />
      <section className="container-x pb-24 text-muted-foreground"><p className="max-w-2xl">Data controller: Sassi Hamdi, Ancona, Italy. We collect only the details you send through the project form, to reply to you. Data is stored in the EU-hosted backend, never sold, and kept up to 24 months. You may request access, correction or deletion at any time by email. Full legal text to be reviewed before launch.</p></section>
    </>
  );
}
