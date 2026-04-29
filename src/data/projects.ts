import type { Project, ProjectCategoryId } from "@/types/portfolio";

const projectCategoryOrder: ProjectCategoryId[] = [
  "Healthcare",
  "Workflow Systems",
  "Backend Platform",
  "Operations",
];

export const projectCategories = projectCategoryOrder;

export const projects: Project[] = [
  {
    id: "hospital-workforce",
    title: "Hospital Management & Workforce Allocation System",
    description:
      "Backend platform for automated staff allocation, workload balancing, and secure role-based access in hospital operations.",
    category: "Healthcare",
    tech: ["Java", "Spring Boot", "REST APIs", "JWT", "RBAC", "PostgreSQL"],
    imageSrc: "/images/project-securechat.svg",
    links: {
      github: {
        label: "GitHub",
        href: "https://github.com/MahenthMMahi",
      },
    },
  },
  {
    id: "workflow-engine",
    title: "Workflow Engine Platform",
    description:
      "Configurable workflow platform supporting multi-step task execution with a roadmap for predictive intelligence support.",
    category: "Workflow Systems",
    tech: ["Java", "Spring Boot", "Workflow Design", "REST APIs", "MongoDB"],
    imageSrc: "/images/project-recommender.svg",
    links: {
      github: {
        label: "GitHub",
        href: "https://github.com/MahenthMMahi",
      },
    },
  },
  {
    id: "healthcare-ops-suite",
    title: "Healthcare Operations Suite",
    description:
      "Integrated modules for transporter requests, asset tracking, and operation theater workflow optimization.",
    category: "Healthcare",
    tech: ["Java", "Spring Boot", "PostgreSQL", "MongoDB", "API Optimization"],
    imageSrc: "/images/project-portfolio-suite.svg",
    links: {
      github: {
        label: "GitHub",
        href: "https://github.com/MahenthMMahi",
      },
    },
  },
  {
    id: "ecommerce-ops-dashboard",
    title: "E-commerce Operations Dashboard (Concept)",
    description:
      "Operations-focused dashboard concept for inventory tracking, order monitoring, and sales insight workflows.",
    category: "Operations",
    tech: ["Operations Analytics", "Inventory", "Order Tracking", "Reporting"],
    imageSrc: "/images/project-cms.svg",
    links: {
      github: {
        label: "GitHub",
        href: "https://github.com/MahenthMMahi",
      },
    },
  },
  {
    id: "workflow-automation-core",
    title: "Workflow Automation Core",
    description:
      "Backend core services for workflow automation and operational process improvements in startup product environments.",
    category: "Backend Platform",
    tech: ["Java", "Spring Boot", "Architecture", "Optimization", "Agile"],
    imageSrc: "/images/project-batch.svg",
    links: {
      github: { label: "GitHub", href: "https://github.com/MahenthMMahi" },
    },
  },
];

