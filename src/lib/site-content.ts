import type {
  HeroMetric,
  Insight,
  InsightDetail,
  ProcessStep,
  Project,
  ProjectCaseStudy,
  ServiceDetail,
  Service,
  SkillGroup,
} from "@/lib/site-types";

export const personalInfo = {
  name: "Udoch",
  role: "AI Systems Builder & Product Strategist",
  email: "hello@udoch.dev",
  linkedIn: "https://www.linkedin.com",
};

export const imageAssets = {
  hero: "/images/hero-photo.jpg",
  profile: "/images/profile.jpg",
};

export const heroContent = {
  eyebrow: "AI Systems Builder | Product Strategist | Automation Architect",
  headline: "I design AI-powered operating systems that make execution faster, cleaner, and harder to compete against.",
  supportingText:
    "From workflow automation to product architecture, I build high-leverage systems that remove friction, sharpen decisions, and scale operational performance.",
};

export const heroMetrics: HeroMetric[] = [
  { value: "58%", label: "Faster response cycles" },
  { value: "32+", label: "Hours automated weekly" },
  { value: "4x", label: "Decision visibility" },
];

export const aboutContent = {
  intro:
    "I work at the intersection of AI systems, product strategy, and operational architecture. My background in mechatronics engineering shapes how I approach complexity: define constraints, model the system, then execute with precision.",
  detail:
    "My work helps teams move from scattered tools to integrated operating systems. That means cleaner process design, stronger interfaces, and intelligent automation that compounds value over time.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Automation",
    skills: [
      "Workflow Intelligence Design",
      "Prompt and Agent Orchestration",
      "Process Automation Mapping",
      "Decision Support Systems",
    ],
  },
  {
    title: "Product Design",
    skills: [
      "Product Discovery and Definition",
      "UX Strategy for Complex Tools",
      "Interface Systems Thinking",
      "Rapid Prototyping",
    ],
  },
  {
    title: "Systems Architecture",
    skills: [
      "Operational System Modeling",
      "Information Flow Design",
      "Scalable Integration Planning",
      "Cross-Functional Architecture",
    ],
  },
  {
    title: "Process Optimization",
    skills: [
      "Constraint Analysis",
      "KPI-Driven Process Redesign",
      "SOP and Workflow Structuring",
      "Efficiency and Throughput Design",
    ],
  },
];

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "ai-integration",
    title: "AI Integration",
    description:
      "Embed AI capabilities into live operations with governance, workflow clarity, and measurable business impact.",
    summary:
      "A structured integration engagement that moves your team from scattered AI experiments to dependable operational systems.",
    icon: "neural",
    href: "/services/ai-integration",
    image: "/images/project-1.jpg",
    whatItIncludes: [
      "AI readiness audit of workflows, tooling, and data quality",
      "Use-case prioritization by business value and implementation effort",
      "Target architecture for AI-enabled operations",
      "Human-in-the-loop controls and governance policies",
    ],
    deliverables: [
      "AI integration blueprint",
      "Workflow and systems map",
      "Prompt and automation standards",
      "Pilot implementation plan",
    ],
    engagementLength: "2-6 weeks depending on scope",
    idealFor: [
      "Operations teams introducing AI into daily execution",
      "Leaders seeking measurable gains instead of generic AI pilots",
      "Organizations that need quality control and reliability from AI outputs",
    ],
    outcomes: [
      "Faster decision support and execution flow",
      "Lower experimentation waste",
      "Clear ownership, controls, and rollout plan",
    ],
  },
  {
    slug: "automation-systems",
    title: "Automation Systems",
    description:
      "Design automation layers that cut repetitive effort, reduce errors, and standardize execution across teams.",
    summary:
      "An automation architecture engagement focused on replacing fragile manual steps with resilient, observable workflows.",
    icon: "automation",
    href: "/services/automation-systems",
    image: "/images/project-3.jpg",
    whatItIncludes: [
      "Process decomposition and bottleneck analysis",
      "Event-driven automation design",
      "Failure handling, retries, and exception logic",
      "Operational observability and alert design",
    ],
    deliverables: [
      "Automation system blueprint",
      "Task orchestration flow specs",
      "Exception handling framework",
      "Monitoring and maintenance checklist",
    ],
    engagementLength: "3-8 weeks depending on complexity",
    idealFor: [
      "Teams losing time to repetitive handoffs",
      "Organizations with scaling back-office operations",
      "Companies requiring consistency across distributed teams",
    ],
    outcomes: [
      "Reduced manual workload",
      "Improved throughput and consistency",
      "Lower error rates across core workflows",
    ],
  },
  {
    slug: "product-design",
    title: "Product Design",
    description:
      "Shape digital products and internal platforms from problem framing to interaction logic, optimized for adoption.",
    summary:
      "A product strategy and interface design engagement for teams building workflow-heavy tools that need real user adoption.",
    icon: "product",
    href: "/services/product-design",
    image: "/images/project-2.jpg",
    whatItIncludes: [
      "Discovery interviews and workflow analysis",
      "Product scope definition and prioritization",
      "Information architecture and key interaction flows",
      "High-fidelity interface direction for implementation",
    ],
    deliverables: [
      "Product strategy brief",
      "User-flow and IA maps",
      "Design system direction",
      "Clickable prototype for validation",
    ],
    engagementLength: "2-6 weeks based on product stage",
    idealFor: [
      "Founders defining product direction",
      "Ops teams building internal platforms",
      "Engineering-heavy teams that need stronger UX clarity",
    ],
    outcomes: [
      "Faster product decisions and clearer roadmap",
      "Higher usability and adoption confidence",
      "Stronger alignment between business and product teams",
    ],
  },
  {
    slug: "process-architecture",
    title: "Process Architecture",
    description:
      "Structure scalable operating models that align people, technology, and decision flow as organizations scale.",
    summary:
      "A systems architecture engagement for redesigning how work moves through your organization under growth pressure.",
    icon: "architecture",
    href: "/services/process-architecture",
    image: "/images/project-2.jpg",
    whatItIncludes: [
      "Current-state process diagnostics",
      "Role and responsibility redesign for flow efficiency",
      "Decision architecture and escalation logic",
      "SOP structure and governance framework",
    ],
    deliverables: [
      "Future-state operating model",
      "Process maps and responsibility matrix",
      "Decision framework and governance docs",
      "Rollout sequence with adoption checkpoints",
    ],
    engagementLength: "3-8 weeks depending on org size",
    idealFor: [
      "Growing teams with execution bottlenecks",
      "Leaders needing clearer system ownership",
      "Organizations preparing for scale or transformation",
    ],
    outcomes: [
      "Clearer execution flow across teams",
      "Better accountability and reduced process drift",
      "Scalable systems foundation for growth",
    ],
  },
];

export const services: Service[] = serviceDetails.map((service) => ({
  slug: service.slug,
  title: service.title,
  description: service.description,
  icon: service.icon,
  href: service.href,
}));

export const processSteps: ProcessStep[] = [
  {
    title: "Diagnose",
    description:
      "Map workflows, constraints, and failure points to isolate what is slowing execution.",
  },
  {
    title: "Architect",
    description:
      "Design the operating model across people, process, product, and AI tooling with clear ownership.",
  },
  {
    title: "Build",
    description:
      "Implement focused systems quickly, from interaction layer to automation logic and reporting.",
  },
  {
    title: "Scale",
    description:
      "Operationalize with SOPs, feedback loops, and governance so gains remain strong under growth.",
  },
];

export const caseStudies: ProjectCaseStudy[] = [
  {
    slug: "ai-workflow-automation-client-ops",
    title: "AI Workflow Automation for Client Operations",
    description:
      "Re-architected fragmented intake and execution handoff into one intelligent workflow pipeline.",
    image: "/images/project-1.jpg",
    technologies: ["Next.js", "Node.js", "OpenAI API", "Zapier"],
    outcome: "Reduced response time by 58% and improved handoff quality.",
    challenge:
      "The team handled high request volume across disconnected tools, creating delays, missed context, and inconsistent output quality.",
    approach: [
      "Mapped the full lifecycle from intake to execution and identified handoff friction.",
      "Designed an AI triage and summarization layer to classify and enrich incoming requests.",
      "Built automation paths for routing, priority handling, and task brief generation.",
      "Implemented lightweight review controls to preserve quality and traceability.",
    ],
    impact: [
      { value: "58%", label: "Faster first response" },
      { value: "43%", label: "Improvement in brief quality" },
      { value: "0", label: "Critical requests missed" },
    ],
  },
  {
    slug: "operations-intelligence-dashboard",
    title: "Internal Operations Intelligence Dashboard",
    description:
      "Unified leadership visibility across KPIs, anomalies, and intervention recommendations.",
    image: "/images/project-2.jpg",
    technologies: ["React", "TypeScript", "PostgreSQL", "Analytics"],
    outcome: "Cut reporting cycle time from weekly to near real-time.",
    challenge:
      "Decision-makers lacked a live view of operational health and relied on delayed, manually assembled reports.",
    approach: [
      "Consolidated data from multiple operational systems into a single metric model.",
      "Designed role-specific dashboard views for executives and operational leads.",
      "Added anomaly detection and contextual prompts for faster intervention.",
      "Introduced metric definitions to align interpretation across teams.",
    ],
    impact: [
      { value: "85%", label: "Reporting time reduced" },
      { value: "4x", label: "Faster issue detection" },
      { value: "1", label: "Shared source of truth" },
    ],
  },
  {
    slug: "process-automation-engine",
    title: "Business Process Automation Engine",
    description:
      "Converted repetitive operational tasks into a resilient event-driven automation system.",
    image: "/images/project-3.jpg",
    technologies: ["Python", "API Integrations", "Workflow Orchestration"],
    outcome: "Eliminated 32+ hours of manual operations every week.",
    challenge:
      "Core operations depended on repetitive manual steps that caused quality drift and consumed high-value team bandwidth.",
    approach: [
      "Reframed manual workflows as event-driven process blocks with clear states.",
      "Implemented automation jobs with monitoring, retries, and exception paths.",
      "Built logging and observability so non-technical teams could trust and audit output.",
      "Rolled out in stages to de-risk adoption and preserve continuity.",
    ],
    impact: [
      { value: "32+", label: "Hours saved weekly" },
      { value: "27%", label: "Error rate reduction" },
      { value: "2.3x", label: "Operational throughput" },
    ],
  },
  {
    slug: "digital-product-strategy-prototype",
    title: "Digital Product Strategy Prototype",
    description:
      "Defined and prototyped a workflow-heavy SaaS concept for rapid validation and alignment.",
    image: "/images/project-2.jpg",
    technologies: ["Figma", "Product Discovery", "User Interviews"],
    outcome: "Accelerated validation and secured stakeholder alignment early.",
    challenge:
      "The founding team had strong domain knowledge but no shared product model, making roadmap decisions unstable.",
    approach: [
      "Led discovery workshops to align on users, jobs-to-be-done, and system constraints.",
      "Translated findings into a modular product architecture and interaction model.",
      "Developed high-fidelity prototype flows for critical workflows.",
      "Used structured feedback rounds to converge quickly on scope and direction.",
    ],
    impact: [
      { value: "3x", label: "Faster decision cycles" },
      { value: "70%", label: "Scope clarity improvement" },
      { value: "2", label: "Validated pilot opportunities" },
    ],
  },
];

export const projects: Project[] = caseStudies.map((study) => ({
  slug: study.slug,
  title: study.title,
  description: study.description,
  image: study.image,
  technologies: study.technologies,
  outcome: study.outcome,
}));

export const insightDetails: InsightDetail[] = [
  {
    slug: "ai-value-inside-workflows",
    title: "AI Is Most Valuable Inside Existing Workflows",
    summary:
      "The strongest AI outcomes come from redesigning process logic, not adding a chatbot on top of broken operations.",
    href: "/insights/ai-value-inside-workflows",
    perspective:
      "Teams often overestimate the value of standalone AI interfaces and underestimate workflow architecture. AI becomes strategic when it is embedded where decisions and handoffs already happen.",
    keyShifts: [
      "Move from AI feature thinking to workflow outcome thinking",
      "Design for decision speed and quality, not novelty",
      "Treat AI prompts and rules as operating assets",
    ],
    playbook: [
      "Map your current execution flow and identify high-friction steps",
      "Select one high-frequency, high-impact AI insertion point",
      "Define quality controls and human review thresholds",
      "Measure turnaround, quality, and adoption after rollout",
    ],
    pitfalls: [
      "Deploying AI without clear ownership",
      "Skipping exception handling for edge cases",
      "Tracking usage but not business outcomes",
    ],
  },
  {
    slug: "scalable-systems-constraint-mapping",
    title: "Scalable Systems Start With Constraint Mapping",
    summary:
      "Before scaling tooling, identify bottlenecks, failure modes, and decision friction points that shape architectural choices.",
    href: "/insights/scalable-systems-constraint-mapping",
    perspective:
      "Scaling a broken process compounds waste. Constraint mapping forces architectural decisions to be grounded in real operational limits and failure patterns.",
    keyShifts: [
      "Map constraints before selecting tools",
      "Design for failure visibility, not only happy paths",
      "Use bottlenecks to prioritize architecture investments",
    ],
    playbook: [
      "Document process stages, owners, and throughput metrics",
      "Highlight delay points, rework loops, and decision bottlenecks",
      "Define which constraints are technical vs organizational",
      "Build architecture around the highest-leverage constraints first",
    ],
    pitfalls: [
      "Assuming more tooling automatically means scale",
      "Ignoring team decision latency",
      "Treating architecture as purely technical",
    ],
  },
  {
    slug: "product-thinking-for-engineers",
    title: "Product Thinking Is a Competitive Edge for Engineers",
    summary:
      "Engineers who frame problems in user and business terms create solutions that are adopted faster and last longer.",
    href: "/insights/product-thinking-for-engineers",
    perspective:
      "Technical excellence alone does not guarantee impact. Product thinking connects engineering choices to user behavior, business priorities, and adoption reality.",
    keyShifts: [
      "From feature output to user outcome",
      "From technical assumptions to validated behavior",
      "From isolated delivery to cross-functional clarity",
    ],
    playbook: [
      "Define the decision or behavior each feature should change",
      "Specify success criteria before implementation starts",
      "Prototype critical interaction flows before full build",
      "Instrument usage and outcome metrics post-release",
    ],
    pitfalls: [
      "Building for edge technical elegance over user value",
      "Skipping discovery because implementation seems obvious",
      "Lack of shared definitions for product success",
    ],
  },
  {
    slug: "automation-strategy-reliability-first",
    title: "Automation Strategy Should Prioritize Reliability",
    summary:
      "High-quality automation balances speed with observability, fallback paths, and clear ownership of each workflow step.",
    href: "/insights/automation-strategy-reliability-first",
    perspective:
      "Fast automation that fails silently creates operational risk. Durable automation requires visibility, governance, and clear recovery behavior.",
    keyShifts: [
      "Treat reliability as a primary design objective",
      "Design monitoring and fallback before scale",
      "Assign clear ownership for each automated segment",
    ],
    playbook: [
      "Define failure conditions and acceptable risk thresholds",
      "Implement alerts, retries, and exception routing",
      "Create operational runbooks for failure recovery",
      "Review automation performance on a fixed cadence",
    ],
    pitfalls: [
      "No alerting for failed automations",
      "No documented fallback path",
      "Ambiguous ownership when incidents occur",
    ],
  },
];

export const insights: Insight[] = insightDetails.map((insight) => ({
  slug: insight.slug,
  title: insight.title,
  summary: insight.summary,
  href: insight.href,
}));

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Fit", href: "#fit" },
  { label: "Projects", href: "#projects" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];
