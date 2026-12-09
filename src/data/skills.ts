export type SkillCategory = {
  title: string;
  icon: "frontend" | "backend" | "database" | "integration" | "tools" | "soft";
  // Ordered by weight: the Skills section shows the first few and counts the rest.
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "frontend",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5",
      "CSS3",
      "CoreUI",
      "Responsive Web Design",
      "UI/UX Implementation"
    ]
  },
  {
    title: "Backend",
    icon: "backend",
    skills: [
      "PHP",
      "CodeIgniter",
      "Laravel",
      "Golang",
      "ASP.NET Core",
      "RESTful API",
      "API Integration",
      "Basic Authentication"
    ]
  },
  {
    title: "Database",
    icon: "database",
    skills: [
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "Database Design",
      "Query Optimization",
      "Data Mapping",
      "Stored Procedure / Function Integration"
    ]
  },
  {
    title: "System Integration",
    icon: "integration",
    skills: [
      "SAP Integration",
      "API Gateway",
      "Real-time Data Synchronization",
      "Enterprise System Integration",
      "Financial Data Integration",
      "Inventory Data Integration"
    ]
  },
  {
    title: "Tools",
    icon: "tools",
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "Postman",
      "Docker basic",
      "Visual Studio Code",
      "Linux basic",
      "Vercel",
      "Xcode basic"
    ]
  },
  {
    title: "Soft Skills",
    icon: "soft",
    skills: [
      "System Analysis",
      "Problem Solving",
      "Technical Documentation",
      "Team Collaboration",
      "Maintenance & Troubleshooting",
      "Stakeholder Communication",
      "Continuous Learning"
    ]
  }
];
