import { describe, expect, it } from "vitest";
import { getCaseStudy, parseCaseStudy } from "@/lib/case-studies";

const reported = { status: "founder-reported", challenge: "Multilingual hotel reception", solution: [], technologies: [], delivered: [], measurements: [], languageCount: 6 };
describe("Case-study evidence", () => {
  it("keeps hypothetical time and performance figures separate from delivered capabilities", () => {
    const planning = { evidence: "illustrative-targets", deliveryRange: "6–10 weeks", scope: "Bounded pilot", targets: [["20%", "Example task-time reduction target"]] };
    const study = parseCaseStudy(JSON.stringify({ ...reported, planning }));
    expect(study?.planning?.evidence).toBe("illustrative-targets");
    expect(study?.planning?.deliveryRange).toBe("6–10 weeks");
    expect(study?.delivered).toEqual([]);
    expect(parseCaseStudy(JSON.stringify({ ...reported, planning: { ...planning, evidence: "achieved" } }))).toBeNull();
  });
  it("preserves the founder's six-language hotel capability", () => {
    const study = parseCaseStudy(JSON.stringify(reported));
    expect(study?.languageCount).toBe(6);
    expect(study?.status).toBe("founder-reported");
  });
  it("does not turn old invented result fields into outcome evidence", () => {
    const project = { category: "AI", summary: "Legacy example", case_study: "", result: "99.95% uptime" };
    const study = getCaseStudy(project);
    expect(study.status).toBe("illustrative");
    expect(study.measurements).toEqual([]);
    expect(study.delivered).toEqual([]);
    expect(JSON.stringify(study)).not.toContain("99.95%");
  });
  it("rejects malformed project details instead of mislabelling them as real work", () => {
    expect(parseCaseStudy('{"status":"founder-reported"}')).toBeNull();
    expect(parseCaseStudy('broken')).toBeNull();
    expect(parseCaseStudy(JSON.stringify({ ...reported, languageCount: -1 }))).toBeNull();
  });
});
