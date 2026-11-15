import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import { siteContentQuery } from "@/lib/content";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ProjectList } from "@/components/site/ContentLists";

export const Route = createFileRoute("/work")({
  head: () => ({ meta: seo("Selected work", "Mobile apps, AI platforms and cloud migrations delivered for companies across Europe.") }),
  component: Page,
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
});

function Page() {
  const { data } = useSuspenseQuery(siteContentQuery);
  return (
    <>
      <PageHero eyebrow="Adriforge" title="Selected work" sub="Mobile apps, AI platforms and cloud migrations delivered for companies across Europe." />
      <section className="container-x pb-24"><p className="mb-10 text-sm text-muted-foreground">Illustrative concepts, not verified client case studies. Real project stories will be added with client permission.</p><ProjectList projects={data.projects} /></section>
    </>
  );
}
