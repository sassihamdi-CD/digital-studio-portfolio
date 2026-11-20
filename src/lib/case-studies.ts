import { z } from "zod";
import type { Tables } from "@/integrations/supabase/types";
import mobile from "@/assets/work-mobile.jpg";
import ai from "@/assets/work-ai.jpg";

const pair = z.tuple([z.string().min(1), z.string().min(1)]);
export const caseStudySchema = z.object({
  status: z.enum(["founder-reported", "illustrative"]),
  challenge: z.string().min(1),
  solution: z.array(pair),
  technologies: z.array(pair),
  delivered: z.array(pair),
  measurements: z.array(pair),
  languageCount: z.number().int().positive().optional(),
  planning: z.object({
    evidence: z.literal("illustrative-targets"),
    deliveryRange: z.string().min(1),
    scope: z.string().min(1),
    targets: z.array(pair),
  }).optional(),
});
export type CaseStudy = z.infer<typeof caseStudySchema>;
export function parseCaseStudy(value: string | null | undefined): CaseStudy | null {
  if (!value?.trim()) return null;
  try {
    const parsed = caseStudySchema.safeParse(JSON.parse(value));
    return parsed.success ? parsed.data : null;
  } catch { return null; }
}
export function getCaseStudy(project: Pick<Tables<"projects">, "case_study" | "category" | "summary">) {
  const study = parseCaseStudy(project.case_study);
  return {
    ...(study ?? { status: "illustrative" as const, challenge: project.summary, solution: [], technologies: [], delivered: [], measurements: [] }),
    image: /mobile|fitness|immigration/i.test(project.category) ? mobile : ai,
    hasDetails: Boolean(study),
  };
}
