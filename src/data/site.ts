import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Code2,
  BrainCircuit,
  Globe2,
  TrendingUp,
  HeartPulse,
  Landmark,
  Hotel,
  BookOpen,
  Factory,
} from "lucide-react";

export type ServiceItem = {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  hero: string;
  intro: string;
  benefits: string[];
  process: { title: string; desc: string }[];
};

export type IndustryItem = {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  intro: string;
  challenges: string[];
  solutions: string[];
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "facility-management",
    title: "Integrated Facility Management",
    short: "Reliable, efficient management of physical spaces and operations.",
    icon: Building2,
    hero: "Seamless facility operations, end to end",
    intro:
      "Our integrated facility management solutions ensure your physical spaces run efficiently, safely and cost-effectively. From maintenance scheduling to vendor coordination, we handle operations so you can focus on your core business.",
    benefits: [
      "Centralised management of multi-site facilities across India",
      "Preventive maintenance programs to reduce downtime and costs",
      "Vendor management and SLA-backed service delivery",
      "Compliance with safety, statutory and environmental standards",
    ],
    process: [
      {
        title: "Assessment",
        desc: "Audit existing facility operations and identify gaps.",
      },
      {
        title: "Strategy",
        desc: "Design a tailored facility management roadmap.",
      },
      {
        title: "Implementation",
        desc: "Deploy trained teams and management systems.",
      },
      {
        title: "Optimize",
        desc: "Continuous performance reviews and cost reduction.",
      },
    ],
  },
  {
    slug: "it-software-services",
    title: "IT & Software Services",
    short: "Custom-built digital solutions to power modern businesses.",
    icon: Code2,
    hero: "Technology solutions built for your business",
    intro:
      "We design and deliver custom software, enterprise applications and digital transformation initiatives that solve real business problems. Our technology teams combine domain expertise with modern engineering practices.",
    benefits: [
      "Full-cycle development from architecture to deployment",
      "Dedicated engineering teams aligned to your tech stack",
      "Agile delivery with transparent milestone-based reporting",
      "Post-launch support, maintenance and continuous improvement",
    ],
    process: [
      {
        title: "Discovery",
        desc: "Understand business goals, users and technical requirements.",
      },
      {
        title: "Design",
        desc: "Architecture, UX and technical blueprinting.",
      },
      {
        title: "Build",
        desc: "Agile sprints with regular demos and feedback loops.",
      },
      {
        title: "Launch & Support",
        desc: "Deployment, handover and ongoing managed support.",
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI & Automation Solutions",
    short: "Leverage AI to automate processes and improve decision-making.",
    icon: BrainCircuit,
    hero: "AI-powered automation for smarter operations",
    intro:
      "We implement practical AI solutions that reduce manual work, improve accuracy and enhance customer experience. From intelligent process automation to predictive analytics, our AI services deliver measurable ROI.",
    benefits: [
      "Intelligent Process Automation to eliminate repetitive workflows",
      "AI chatbots for 24/7 customer and internal support",
      "Data analytics dashboards for real-time business insights",
      "Predictive systems to forecast trends and optimize decisions",
    ],
    process: [
      {
        title: "Discover",
        desc: "Identify automation opportunities and define success metrics.",
      },
      {
        title: "Design",
        desc: "Select the right AI tools and architect the solution.",
      },
      {
        title: "Deploy",
        desc: "Build, test and integrate AI systems into your workflows.",
      },
      {
        title: "Optimize",
        desc: "Monitor performance, retrain models and scale impact.",
      },
    ],
  },
  {
    slug: "gcc-services",
    title: "Global Capability Center (GCC) Services",
    short: "End-to-end setup and management of offshore delivery centers.",
    icon: Globe2,
    hero: "Launch & scale your GCC in India",
    intro:
      "From infrastructure and hiring to operations and technology, we help you establish and scale high-performing Global Capability Centers in India. Reduce costs by 30–50% while accessing a deep pool of skilled talent.",
    benefits: [
      "GCC strategy, location selection and compliance roadmap",
      "End-to-end talent acquisition and team building",
      "Facility setup, IT infrastructure and office management",
      "Ongoing operations oversight with dedicated delivery leads",
    ],
    process: [
      {
        title: "Strategy",
        desc: "Define GCC scope, location, structure and compliance framework.",
      },
      {
        title: "Setup",
        desc: "Establish infrastructure, legal entity and IT systems.",
      },
      {
        title: "Talent",
        desc: "Recruit and onboard dedicated offshore teams.",
      },
      {
        title: "Scale",
        desc: "Operational governance, performance management and growth.",
      },
    ],
  },
  {
    slug: "business-consulting",
    title: "Business Consulting",
    short: "Strategic guidance for growth, efficiency and transformation.",
    icon: TrendingUp,
    hero: "Strategic consulting for the next phase of growth",
    intro:
      "Our consulting practice helps organisations navigate complexity, unlock efficiency and build the capabilities needed to scale. We combine business strategy with operational expertise to deliver transformation that sticks.",
    benefits: [
      "Business process optimisation and cost reduction programs",
      "Digital transformation strategy and change management",
      "Market entry, expansion and GCC feasibility advisory",
      "Leadership alignment and organisational design support",
    ],
    process: [
      {
        title: "Diagnose",
        desc: "Deep-dive into current state, pain points and opportunities.",
      },
      {
        title: "Strategise",
        desc: "Co-create a prioritised transformation roadmap.",
      },
      {
        title: "Execute",
        desc: "Hands-on implementation support alongside your team.",
      },
      {
        title: "Sustain",
        desc: "Embed capabilities and measure long-term outcomes.",
      },
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "banking-finance",
    title: "Banking & Finance",
    short: "AI-driven operations and GCC delivery for BFSI excellence.",
    icon: Landmark,
    intro:
      "We help banks, NBFCs and fintechs modernise operations through AI automation, managed facilities and offshore capability centers — reducing costs while improving compliance and customer experience.",
    challenges: [
      "High operational costs and manual-heavy back-office processes",
      "Regulatory compliance and risk management complexity",
      "Pressure to digitise and scale without ballooning headcount",
    ],
    solutions: [
      "AI-powered process automation for lending, KYC and compliance",
      "GCC setup for shared services and digital operations teams",
      "Integrated facility management for branch and HO networks",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare & Life Sciences",
    short: "Technology and operations solutions for modern healthcare.",
    icon: HeartPulse,
    intro:
      "We partner with hospitals, pharma firms and diagnostics chains to streamline operations, deploy healthcare IT systems and build offshore capability teams that support clinical and administrative functions.",
    challenges: [
      "Fragmented systems leading to data and operational silos",
      "Multi-location facility management at scale",
      "Need for specialised tech talent without high overhead",
    ],
    solutions: [
      "Custom healthcare software and AI-driven patient analytics",
      "GCC setup for medical coding, billing and data operations",
      "End-to-end facility management for hospitals and clinics",
    ],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    short: "Smart operations and technology for exceptional guest experiences.",
    icon: Hotel,
    intro:
      "We support hotels, resorts and hospitality chains with integrated facility management, AI-powered guest engagement tools and operational consulting to elevate service quality and reduce costs.",
    challenges: [
      "High operational costs and inconsistent service delivery",
      "Managing large multi-property facility portfolios",
      "Seasonal demand spikes and workforce agility needs",
    ],
    solutions: [
      "Integrated facility management for hotels and resorts",
      "AI chatbots and automation for guest services and bookings",
      "Business consulting for operational efficiency and cost reduction",
    ],
  },
  {
    slug: "education",
    title: "Education & EdTech",
    short: "Digital transformation and operations for the education sector.",
    icon: BookOpen,
    intro:
      "We help schools, universities and EdTech companies build modern digital infrastructure, automate administrative workflows and establish offshore delivery centers for tech and content operations.",
    challenges: [
      "Legacy systems slowing digital transformation",
      "Need for scalable tech and content operations teams",
      "Budget constraints limiting in-house capability building",
    ],
    solutions: [
      "Custom LMS, portals and EdTech software development",
      "AI automation for admissions, student support and reporting",
      "GCC setup for offshore tech and instructional design teams",
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing & Industrial",
    short: "Operational excellence and smart automation for industry.",
    icon: Factory,
    intro:
      "We help manufacturers optimize plant operations, deploy IoT and AI-driven automation, and establish global capability centers for engineering and supply chain functions — driving efficiency at scale.",
    challenges: [
      "Rising operational costs and manual process inefficiencies",
      "Need for real-time visibility across production and supply chain",
      "Scaling engineering and operations teams cost-effectively",
    ],
    solutions: [
      "AI and IoT automation for production monitoring and quality",
      "Integrated facility and plant management services",
      "GCC setup for engineering, procurement and operations teams",
    ],
  },
];

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  {
    label: "Services",
    to: "/services",
    children: SERVICES.map((s) => ({
      label: s.title,
      to: `/services/${s.slug}`,
    })),
  },
  {
    label: "Industry Solutions",
    to: "/industries",
    children: INDUSTRIES.map((i) => ({
      label: i.title,
      to: `/industries/${i.slug}`,
    })),
  },
  { label: "Contact", to: "/contact" },
] as const;

export const COMPANY = {
  name: "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
  tagline: "Smart Operations. Intelligent Systems. Global Delivery.",
  email: "sales@lotgloglobaltech.in",
  phone: "+91 83411 16676",
  address: "Hyderabad, Telangana, India",
};
