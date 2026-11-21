import { z } from "zod";
import type { Tables } from "@/integrations/supabase/types";
import mobile from "@/assets/work-mobile.jpg";
import ai from "@/assets/work-ai.jpg";
import coworker from "@/assets/local-coworker.webp.asset.json";
import fitness from "@/assets/fitness-nutrition.webp.asset.json";
import immigration from "@/assets/immigration-assistant.webp.asset.json";
import manufacturing from "@/assets/manufacturing-ai.webp.asset.json";
import hotel from "@/assets/hotel-voice.webp.asset.json";
import founder from "@/assets/founder-os.webp.asset.json";

const projectVisuals: Record<string, string> = {
  "751455b6-5073-460c-ae95-39c08e828c97": coworker.url,
  "0713d948-a60b-4b4d-a154-13914b61fd03": fitness.url,
  "420ba376-55a4-4449-b9b1-9f6255c8db88": immigration.url,
  "c6bade5b-20d7-4bc5-a878-99ad122ac8b4": manufacturing.url,
  "d8f5c71e-426d-4916-bd0f-ab600e7da7f8": hotel.url,
  "d9b6d2ee-499d-40dc-a733-b0406d619a91": founder.url,
};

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
export function getCaseStudy(project: Pick<Tables<"projects">, "case_study" | "category" | "summary"> & { id?: string }) {
  const study = parseCaseStudy(project.case_study);
  return {
    ...(study ?? { status: "illustrative" as const, challenge: project.summary, solution: [], technologies: [], delivered: [], measurements: [] }),
    image: (project.id ? projectVisuals[project.id] : undefined) ?? (/mobile|fitness|immigration/i.test(project.category) ? mobile : ai),
    hasDetails: Boolean(study),
  };
}
