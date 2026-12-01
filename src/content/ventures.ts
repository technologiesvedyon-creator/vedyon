import type { VentureItem } from "@/types";

export const venturesList: VentureItem[] = [
  {
    id: "slyth",
    name: "Slyth",
    status: "ACTIVE PRODUCT",
    category: "PROPRIETARY DIGITAL PRODUCT",
    tagline: "Vedyon's flagship active product initiative.",
    description:
      "Slyth represents Vedyon Technologies' first active venture—conceived, architected, and developed in-house as part of our commitment to building meaningful proprietary digital products alongside client partnerships.",
    url: "https://www.slyth.in/",
    focusAreas: [
      "Proprietary product architecture",
      "End-to-end engineering & execution",
      "Iterative market-driven refinement",
    ],
    featured: true,
  },
  {
    id: "internal-systems",
    name: "Operational & Workflow Platforms",
    status: "IN DEVELOPMENT",
    category: "INTERNAL R&D INITIATIVE",
    tagline: "Modular software foundations designed to streamline business operations.",
    description:
      "Drawing directly from patterns observed across modern businesses, we are developing reusable software tooling focused on operational clarity, automation, and dependable execution.",
    focusAreas: [
      "Workflow orchestration",
      "Clean operational interfaces",
      "Scalable multi-tenant foundations",
    ],
  },
  {
    id: "applied-intelligence",
    name: "Applied Intelligence Tooling",
    status: "FUTURE EXPLORATION",
    category: "RESEARCH & VENTURE PIPELINE",
    tagline: "Exploring practical intelligence systems for knowledge-intensive teams.",
    description:
      "Ongoing research into structured, reliable intelligent systems that assist founders and operators with complex decision workflows without unnecessary complexity.",
    focusAreas: [
      "Deterministic + AI hybrid workflows",
      "Enterprise knowledge systems",
      "High-trust human-in-the-loop design",
    ],
  },
];
