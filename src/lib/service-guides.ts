export const serviceGuides: Record<string, { focus: string; deliverables: string[]; technology: string[]; questions: [string, string][] }> = {
  "mobile-app-development": {
    focus: "A mobile product people can rely on.",
    deliverables: ["Product flows and interface design", "iOS and Android application engineering", "API integrations and account flows", "Offline behaviour and synchronisation", "Device testing and release preparation", "Source code and maintenance handover"],
    technology: ["React Native", "Flutter", "Swift", "APIs & integrations", "App Store", "Google Play"],
    questions: [["Native or cross-platform?", "The choice depends on device features, performance needs, team skills and budget. We discuss these trade-offs before selecting an approach."], ["Can you improve an existing app?", "Yes. We can assess the codebase and user flows, then define a bounded plan for improvements, integrations or a new release."]],
  },
  "web-apps-saas": {
    focus: "Build the product behind your business.",
    deliverables: ["Application architecture and user journeys", "Customer portals and internal workflows", "Tenant separation and access controls", "Billing and third-party integrations", "Performance testing and deployment workflows", "Documentation and operating handover"],
    technology: ["React", "TypeScript", "Python", "PostgreSQL", "Payments", "API integrations"],
    questions: [["Can you build a multi-tenant platform?", "Tenant boundaries, access roles and billing workflows are scoped as core architecture decisions, not added after the first release."], ["Can we connect our existing systems?", "We review available APIs, data ownership and integration constraints with you before committing to an implementation plan."]],
  },
  "ai-automation": {
    focus: "Useful AI, grounded in your workflow.",
    deliverables: ["Use-case and data-readiness assessment", "Document retrieval and assistant workflows", "Evaluation criteria and test datasets", "Human review and escalation paths", "Model integration and cost monitoring", "Operational documentation and handover"],
    technology: ["LLM integrations", "RAG", "Python", "Data pipelines", "Evaluation", "Workflow automation"],
    questions: [["How do you evaluate AI quality?", "We agree concrete tasks, reference examples and failure criteria. Evaluation includes incorrect answers, unavailable data and when human review is required."], ["Where will our data go?", "Hosting, model providers, retention and processing responsibilities must be agreed for the specific solution. We do not assume every provider meets every requirement."]],
  },
  "cloud-devops-consulting": {
    focus: "Infrastructure built to operate, not just deploy.",
    deliverables: ["Architecture and infrastructure review", "Migration planning and risk assessment", "Infrastructure-as-code and release pipelines", "Monitoring and incident visibility", "Cost and capacity review", "Runbooks and team knowledge transfer"],
    technology: ["AWS", "GCP", "Azure", "Terraform", "Kubernetes", "CI/CD"],
    questions: [["Can you help without a full migration?", "Yes. An infrastructure review, pipeline improvement or focused observability project can be a useful first engagement."], ["Do you guarantee uptime or cost savings?", "Targets and service levels depend on the architecture and operating agreement. We set measurable goals after reviewing your current environment, rather than promising generic results."]],
  },
};