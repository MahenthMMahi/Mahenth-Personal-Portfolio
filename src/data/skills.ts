import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend",
    description: "Scalable backend systems for real-world operations.",
    items: [
      { name: "Java", level: 91 },
      { name: "Spring Boot", level: 88 },
      { name: "REST APIs", level: 88 },
      { name: "Hibernate / JPA", level: 84 },
      { name: "JWT + RBAC", level: 82 },
    ],
  },
  {
    id: "database",
    title: "Database",
    description: "Schema design and reliable data operations.",
    items: [
      { name: "PostgreSQL", level: 84 },
      { name: "MongoDB", level: 78 },
      { name: "Schema Design", level: 80 },
      { name: "API Data Optimization", level: 81 },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Practical tooling for delivery and collaboration.",
    items: [
      { name: "Git", level: 90 },
      { name: "Postman", level: 86 },
      { name: "Swagger", level: 82 },
      { name: "Agile / Scrum", level: 82 },
      { name: "Debugging", level: 88 },
    ],
  },
  {
    id: "business",
    title: "Business",
    description: "Cross-domain operations and client-facing execution.",
    items: [
      { name: "Requirement Analysis", level: 85 },
      { name: "Client Handling", level: 84 },
      { name: "Operations Management", level: 80 },
      { name: "E-commerce Platforms", level: 78 },
      { name: "Product Planning", level: 82 },
    ],
  },
  {
    id: "engineering",
    title: "Engineering",
    description: "Structured systems thinking from engineering roots.",
    items: [
      { name: "Problem Solving", level: 90 },
      { name: "Process Thinking", level: 86 },
      { name: "System Design", level: 82 },
      { name: "Workflow Modeling", level: 84 },
      { name: "Cross-functional Collaboration", level: 87 },
    ],
  },
];

