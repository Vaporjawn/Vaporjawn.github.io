import type { ReactNode } from "react";
import {
  CheckCircle,
  Code,
  Speed,
  Groups,
  Timeline,
  Psychology,
  Build,
  Rocket,
  Star,
} from "@mui/icons-material";

/** Theme palette keys a service package can take its accent colour from. */
export type PackageAccent = "info" | "primary" | "secondary";

/** One step of the work process. */
export interface WorkStep {
  label: string;
  description: string;
  icon: ReactNode;
}

/** One service package card. */
export interface ServicePackage {
  /** Used as the card's DOM id, so footer links such as /services#development can scroll to it. */
  id: string;
  title: string;
  subtitle: string;
  price: string;
  features: string[];
  icon: ReactNode;
  accent: PackageAccent;
  recommended: boolean;
}

/** One headline figure shown in the hero. */
export interface ServiceStat {
  label: string;
  value: string;
  icon: ReactNode;
}

/** The four steps of the work process, in order. */
export const workProcess: WorkStep[] = [
  {
    label: "Discovery",
    description: "Requirements, goals and timeline.",
    icon: <Psychology fontSize="small" />,
  },
  {
    label: "Planning",
    description: "A plan with milestones and deliverables.",
    icon: <Timeline fontSize="small" />,
  },
  {
    label: "Development",
    description: "Iterative builds with regular updates.",
    icon: <Build fontSize="small" />,
  },
  {
    label: "Delivery",
    description: "Testing, deployment and documented handover.",
    icon: <Rocket fontSize="small" />,
  },
];

/** The three service packages. */
export const servicePackages: ServicePackage[] = [
  {
    id: "consultation",
    title: "Consultation",
    subtitle: "Expert advice on your project",
    price: "Contact for Pricing",
    features: [
      "Technical consultation",
      "Architecture review",
      "Technology recommendations",
      "Project planning",
      "Email support",
    ],
    icon: <Psychology fontSize="small" />,
    accent: "info",
    recommended: false,
  },
  {
    id: "development",
    title: "Development",
    subtitle: "Full-stack development services",
    price: "Contact for Quote",
    features: [
      "Custom web applications",
      "Frontend & backend development",
      "Database design",
      "API development",
      "Testing & deployment",
      "Documentation",
    ],
    icon: <Code fontSize="small" />,
    accent: "primary",
    recommended: true,
  },
  {
    id: "leadership",
    title: "Project Leadership",
    subtitle: "Project management and team leadership",
    price: "Enterprise Pricing",
    features: [
      "Team management",
      "Project planning",
      "Quality assurance",
      "Risk management",
      "Stakeholder communication",
      "Delivery guarantee",
    ],
    icon: <Groups fontSize="small" />,
    accent: "secondary",
    recommended: false,
  },
];

/** Headline figures shown in the hero. */
export const stats: ServiceStat[] = [
  {
    label: "Years Experience",
    value: "10+",
    icon: <Star fontSize="inherit" />,
  },
  {
    label: "Client Satisfaction",
    value: "100%",
    icon: <CheckCircle fontSize="inherit" />,
  },
  { label: "Response Time", value: "24h", icon: <Speed fontSize="inherit" /> },
];
