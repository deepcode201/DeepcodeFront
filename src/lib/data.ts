import {
  Code2,
  Smartphone,
  Cloud,
  BrainCircuit,
  Gauge,
  Users,
  Sparkles,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: "120+", label: "Projects Shipped" },
  { value: "8yrs", label: "In The Industry" },
  { value: "98%", label: "Client Retention" },
  { value: "20+", label: "Expert Engineers" },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
};

export const SERVICES: Service[] = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Full-stack web applications built with modern frameworks. From performant SPAs to complex enterprise portals — scalable, secure, and pixel-perfect.",
    tags: ["React", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Cross-platform and native mobile experiences engineered for iOS and Android that feel truly native — built with React Native and Swift.",
    tags: ["React Native", "iOS", "Android", "Flutter"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "End-to-end cloud infrastructure, CI/CD pipeline containerization, and scalable deployment on AWS, GCP, or Azure built for resilience.",
    tags: ["AWS", "Docker", "Kubernetes", "Terraform"],
  },
  {
    icon: BrainCircuit,
    title: "AI Integration",
    description:
      "Embedding intelligent capabilities into your product. Custom ML models, LLM-powered features, and data pipelines that deliver measurable value.",
    tags: ["LLMs", "Python", "TensorFlow", "OpenAI"],
  },
];

export type Project = {
  category: string;
  image: string;
  title: string;
  description: string;
  metrics: string[];
};

export const PROJECTS: Project[] = [
  {
    category: "Web application",
    image: "/projects/crypto-dashboard.jpg",
    title: "FinCore Dashboard",
    description:
      "A real-time financial analytics platform serving 50,000+ daily active users. Built with React, GraphQL, and WebSockets for live data streaming.",
    metrics: ["50k+ DAU", "99.9% Uptime", "2x Faster"],
  },
  {
    category: "Mobile application",
    image: "/projects/mobile-apps.jpg",
    title: "Orbit Super App",
    description:
      "A consumer super-app uniting payments, messaging, and commerce in one polished cross-platform experience for 30,000+ daily active users.",
    metrics: ["30k+ DAU", "4.8★ Rating", "iOS + Android"],
  },
  {
    category: "Mobile application",
    image: "/projects/mobile-apps.jpg",
    title: "Pulse Health",
    description:
      "A real-time patient analytics platform serving 50,000+ daily active users. Built with React Native and a HIPAA-compliant data layer.",
    metrics: ["HIPAA", "50k+ Users", "Real-time"],
  },
  {
    category: "Web application",
    image: "/projects/crypto-dashboard.jpg",
    title: "Vault Exchange",
    description:
      "A high-frequency trading dashboard serving 50,000+ daily active users. Built with React, GraphQL, and WebSockets for live data streaming.",
    metrics: ["<40ms Latency", "99.99% Uptime", "SOC 2"],
  },
];

export type Differentiator = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const DIFFERENTIATORS: Differentiator[] = [
  {
    icon: Gauge,
    title: "Speed without compromise",
    description: "Ship fast, never at the cost of quality.",
  },
  {
    icon: Users,
    title: "Collaborate by nature",
    description: "We embed deeply into your team.",
  },
  {
    icon: Sparkles,
    title: "Excellence in every line",
    description: "Clean, tested, maintainable code.",
  },
  {
    icon: ShieldCheck,
    title: "Accountability at every stage",
    description: "Transparent process, owned outcomes.",
  },
];

export type Faq = { question: string; answer: string };

export const FAQS: Faq[] = [
  {
    question: "What types of companies do you typically work with?",
    answer:
      "Our clients range from funded startups to Fortune 500 enterprises across fintech, healthcare, e-commerce, and SaaS. If you have an ambitious product and a high bar for engineering, we're a strong fit.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most engagements run between 8 and 24 weeks depending on scope. We start with a short discovery sprint to define milestones, then ship in two-week iterations so you see working software early and often.",
  },
  {
    question: "Do you offer ongoing support and maintenance?",
    answer:
      "Yes. After launch we offer retainer-based support covering monitoring, performance tuning, security patches, and feature work — so your product keeps improving long after release.",
  },
  {
    question: "What is your development process like?",
    answer:
      "Discovery, design, and iterative delivery. We pair precise engineering with thoughtful design, review every commit, and keep a transparent backlog so you always know what's shipping next.",
  },
  {
    question: "How do you handle intellectual property and code ownership?",
    answer:
      "You own 100% of the code and IP we produce. Everything lives in your repositories, with full documentation and a clean handoff whenever you want to take it in-house.",
  },
  {
    question: "Can you work with our existing in-house development team?",
    answer:
      "Absolutely. We frequently augment in-house teams — adopting your conventions, joining your standups, and reviewing PRs — so we accelerate delivery without disrupting how you already work.",
  },
  {
    question: "What does pricing look like?",
    answer:
      "We scope each engagement individually, with fixed-price milestones or monthly retainers depending on your needs. Reach out and we'll send a transparent proposal within a few days.",
  },
];

export const CONTACT_INFO = {
  location: "San Francisco, CA USA",
  phone: "+1 (415) 882-4400",
  email: "hello@deepcode.dev",
};

export const FOOTER_LINKS = {
  services: [
    { label: "Web Development", href: "#services" },
    { label: "Mobile Apps", href: "#services" },
    { label: "AI Integration", href: "#services" },
    { label: "UX/UI Design", href: "#services" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};
