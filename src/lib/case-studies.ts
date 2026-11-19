import type { Tables } from "@/integrations/supabase/types";
import mobile from "@/assets/work-mobile.jpg";
import ai from "@/assets/work-ai.jpg";

type Study = { challenge: string; solution: [string, string][]; technologies: [string, string][]; measurements: [string, string][]; image: string };
// Catalogue result fields contain invented seed metrics: never publish them as evidence.
export function getCaseStudy(project: Pick<Tables<"projects">, "category">): Study {
  const category = project.category.toLowerCase();
  if (category.includes("mobile")) return {
    image: mobile,
    challenge: "An investment experience needs to make complex financial information understandable on a small screen. This concept explores portfolio data, connected accounts and secure access without overwhelming the user.",
    solution: [["A focused product journey", "Prioritise account access, portfolio overview and investment detail. Validate the information hierarchy before expanding the feature set."], ["Reliable data connections", "Separate banking integrations from the mobile interface, handle delayed updates and make data freshness visible."], ["A release-ready foundation", "Plan secure sessions, biometric re-entry, accessibility checks and automated device tests around core user journeys."]],
    technologies: [["React Native + TypeScript", "Shared mobile application logic"], ["Platform biometrics", "Device-level re-authentication"], ["PostgreSQL", "Structured portfolio data"], ["Banking APIs", "Account connections subject to provider requirements"], ["Maestro", "End-to-end device testing"], ["OpenTelemetry", "Service tracing and diagnostics"]],
    measurements: [["Crash-free sessions", "Crash-free sessions / total sessions, reported separately for iOS and Android over an agreed release window."], ["Portfolio load time", "Compare p95 time to usable portfolio data under equivalent device and network conditions."], ["Onboarding completion", "Completed onboarding / started onboarding, using a defined cohort and observation period."]],
  };
  if (category.includes("cloud")) return {
    image: ai,
    challenge: "A legacy logistics platform can make deployments risky and infrastructure difficult to understand. This concept explores a staged transition that protects operations while introducing repeatable releases and clearer ownership.",
    solution: [["Map before migrating", "Inventory services, integrations and data flows. Define migration boundaries, rollback conditions and dependencies that must remain stable."], ["Build a repeatable platform", "Provision infrastructure as code, containerise suitable workloads and establish tested delivery pipelines rather than migrating everything at once."], ["Make operations observable", "Connect metrics, logs and traces to agreed service indicators. Document incident response, backup recovery and team responsibilities."]],
    technologies: [["AWS", "Candidate hosting platform"], ["Docker", "Reproducible workload packaging"], ["Kubernetes", "Orchestration where complexity is justified"], ["Terraform", "Versioned infrastructure definitions"], ["GitHub Actions", "Automated validation and deployment"], ["OpenTelemetry + Grafana", "Operational tracing and dashboards"]],
    measurements: [["Infrastructure cost", "Compare monthly costs normalised by workload, including migration and ongoing operational overhead."], ["Service availability", "Successful service requests / valid requests over an agreed observation period and service boundary."], ["Deployment lead time", "Compare median time from approved change to production, including validation and rollback readiness."]],
  };
  return {
    image: ai,
    challenge: "Plant managers often work with fragmented production data and manually assembled reports. This concept explores a decision-support workspace that brings operational information together while keeping AI answers traceable and accountable.",
    solution: [["A trustworthy data layer", "Connect approved sources, define common production metrics and surface freshness and missing data rather than hiding inconsistencies."], ["Answers with context", "Retrieve information from authorised sources so natural-language questions return supporting evidence. Respect each user's data access."], ["Human-reviewed decisions", "Keep consequential decisions with people. Evaluate answer quality, unsupported claims and response time before introducing the assistant into daily workflows."]],
    technologies: [["React + TypeScript", "Interactive analytics workspace"], ["Python + FastAPI", "Data processing and application services"], ["PostgreSQL", "Structured operational metrics"], ["Retrieval-augmented generation", "Source-grounded assistant design"], ["Evaluation datasets", "Repeatable accuracy checks"], ["OpenTelemetry", "Pipeline and response diagnostics"]],
    measurements: [["Reporting time", "Compare median minutes for the same reporting task using equivalent datasets and a defined user cohort."], ["Grounded answer accuracy", "Correct, source-supported answers / evaluated answers on a reviewed test set."], ["Weekly adoption", "Weekly active eligible users / eligible users, excluding test accounts and defining the adoption window."]],
  };
}
