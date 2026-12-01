import type { CapabilityCategory, EngagementModel } from "@/types";

export const capabilityCategories: CapabilityCategory[] = [
  {
    id: "digital-products",
    index: "01",
    title: "DIGITAL PRODUCTS",
    tagline: "Custom software, web platforms, mobile applications, and SaaS systems engineered for clarity and longevity.",
    summary:
      "We design and engineer bespoke digital products from initial concept through production deployment—built to serve real users and scale cleanly as demand grows.",
    deliverables: [
      "Custom software development",
      "Web platforms",
      "Mobile applications",
      "SaaS products",
    ],
    businessProblem:
      "Off-the-shelf software forces growing companies into rigid workflows, while poorly architected custom builds accumulate technical debt that stalls new features.",
    technologicalApproach:
      "Domain-driven architecture, modular APIs, strict type safety, and restrained, high-clarity user interfaces designed for rapid iteration without structural rewrites.",
    whatCanBeDeveloped: [
      "Multi-tenant SaaS platforms and subscription applications",
      "Customer-facing web portals and commerce-adjacent platforms",
      "Cross-platform mobile applications and companion tools",
      "Internal operational software tailored to proprietary workflows",
    ],
    expectedOutcomes: [
      "Faster product-to-market execution with clean architectural foundations",
      "Cohesive user experience across desktop and mobile environments",
      "Codebases structured for straightforward feature expansion and team onboarding",
    ],
  },
  {
    id: "intelligent-systems",
    index: "02",
    title: "INTELLIGENT SYSTEMS",
    tagline: "Applied AI solutions, workflow automation, and intelligent business systems grounded in operational utility.",
    summary:
      "We embed practical intelligence and deterministic automation into core business operations—eliminating repetitive manual work and improving decision speed.",
    deliverables: [
      "AI-powered solutions",
      "Automation",
      "Workflow optimization",
      "Intelligent business systems",
    ],
    businessProblem:
      "High-value teams spend disproportionate hours on manual data routing, document processing, repetitive triage, and disconnected operational handoffs.",
    technologicalApproach:
      "Targeted AI integration combined with deterministic workflow orchestration, human-in-the-loop verification, and auditable data pipelines.",
    whatCanBeDeveloped: [
      "Automated document intake, classification, and extraction pipelines",
      "Domain-specific knowledge retrieval and internal decision-support tools",
      "Event-driven operational workflows linking CRM, ERP, and communication tools",
      "Custom intelligent assistants integrated into existing business software",
    ],
    expectedOutcomes: [
      "Measurable reduction in manual processing time and operational error rates",
      "Consistent execution across high-volume operational workflows",
      "Practical AI adoption tied directly to business utility rather than novelty",
    ],
  },
  {
    id: "business-infrastructure",
    index: "03",
    title: "BUSINESS INFRASTRUCTURE",
    tagline: "Cloud foundations, scalable system architecture, and reliable integrations built for continuity.",
    summary:
      "We architect the underlying technical backbone that keeps data synchronized, services resilient, and operations dependable under growth.",
    deliverables: [
      "Cloud solutions",
      "Scalable architecture",
      "System integrations",
      "Business infrastructure",
    ],
    businessProblem:
      "Siloed tools, fragile point-to-point scripts, and under-architected cloud setups create downtime risks, data inconsistencies, and scaling bottlenecks.",
    technologicalApproach:
      "Cloud-native infrastructure, resilient API gateways, structured data modeling, automated deployments, and comprehensive observability.",
    whatCanBeDeveloped: [
      "Cloud infrastructure architecture and migration roadmaps",
      "Bidirectional API integrations across core business platforms",
      "Centralized data pipelines and reporting foundations",
      "High-availability backend services with automated CI/CD workflows",
    ],
    expectedOutcomes: [
      "Unified, trustworthy operational data across departments",
      "Predictable system performance during traffic and workload spikes",
      "Reduced infrastructure fragility and streamlined deployment cycles",
    ],
  },
  {
    id: "digital-transformation",
    index: "04",
    title: "DIGITAL TRANSFORMATION",
    tagline: "Technology strategy, business modernization, and structured process transformation.",
    summary:
      "We work alongside founders and leadership teams to modernize legacy processes and align technology investments with long-term commercial strategy.",
    deliverables: [
      "Technology strategy",
      "Business modernization",
      "Process transformation",
      "Technology consulting",
    ],
    businessProblem:
      "Established organizations often rely on legacy systems and fragmented processes that limit visibility, slow customer response, and complicate expansion.",
    technologicalApproach:
      "Phased modernization roadmaps that replace bottlenecks incrementally without disrupting ongoing business operations.",
    whatCanBeDeveloped: [
      "Comprehensive technology audits and modernization blueprints",
      "Phased legacy system replacement and workflow digitization plans",
      "Vendor, architecture, and build-versus-buy strategic evaluations",
      "Executive technical advisory for upcoming product or market initiatives",
    ],
    expectedOutcomes: [
      "Clear, prioritized technical roadmap aligned with business objectives",
      "Lower operational friction across leadership, operations, and customer teams",
      "Controlled transition from legacy constraints to modern digital foundations",
    ],
  },
  {
    id: "continuous-evolution",
    index: "05",
    title: "CONTINUOUS EVOLUTION",
    tagline: "Ongoing maintenance, technical support, performance optimization, and iterative product advancement.",
    summary:
      "We remain an active engineering partner after launch—protecting reliability, improving speed, and evolving your systems as requirements shift.",
    deliverables: [
      "Maintenance",
      "Technical support",
      "Performance optimization",
      "Continuous development",
    ],
    businessProblem:
      "Software degrades when left unattended—dependencies age, performance slips under new data volume, and user expectations continue advancing.",
    technologicalApproach:
      "Proactive system monitoring, structured release cycles, core web and database performance tuning, and continuous backlog execution.",
    whatCanBeDeveloped: [
      "Dedicated post-launch engineering and system stewardship retainers",
      "Application speed, Core Web Vitals, and database query optimization",
      "Security patching, dependency upgrades, and reliability hardening",
      "Iterative feature releases driven by real operational feedback",
    ],
    expectedOutcomes: [
      "Sustained system uptime, security, and responsiveness over time",
      "Predictable engineering velocity without hiring overhead",
      "Technology assets that compound in value rather than depreciating",
    ],
  },
];

export const engagementModels: EngagementModel[] = [
  {
    id: "project-based",
    title: "Project-Based Development",
    subtitle: "DEFINED SCOPE & MILESTONE EXECUTION",
    description:
      "Structured engagements with clear architectural specifications, transparent milestones, and end-to-end delivery from discovery through production launch.",
    bestFor: [
      "New digital products and MVP platforms",
      "Targeted workflow automation and system integrations",
      "Defined modernization or infrastructure initiatives",
    ],
  },
  {
    id: "long-term-partnership",
    title: "Long-Term Technology Partnerships",
    subtitle: "EMBEDDED STRATEGIC & ENGINEERING CONTINUITY",
    description:
      "Ongoing collaboration where Vedyon acts as your dedicated technology partner—guiding architecture, shipping continuous improvements, and scaling infrastructure alongside your business.",
    bestFor: [
      "Growing companies evolving their core digital platforms",
      "Founders seeking a dependable long-term technical partner",
      "Organizations requiring continuous optimization and strategic advisory",
    ],
  },
];
