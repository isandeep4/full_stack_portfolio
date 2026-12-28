export interface Role {
  title: string;
  company: string;
  /** Link to the company site. Optional. */
  url?: string;
  /** Shown as written, for example "Aug 2022 – Mar 2024". */
  period: string;
  /** Marks the role you hold now; its timeline dot is highlighted. */
  current?: boolean;
  location?: string;
  /** One or two sentences on scope: the team, the system, what you owned. */
  summary: string;
  /** Concrete outcomes, ideally with a number each. */
  highlights: string[];
  stack: string[];
}

/**
 * Newest role first. The Experience section and its navbar link stay hidden
 * while this list is empty.
 */
export const experience: Role[] = [
  {
    title: "Senior Full Stack Engineer",
    company: "Keepit",
    period: "May 2026 – Present",
    current: true,
    summary:
      "I architect and build the Booking & Billing middleware that orchestrates subscription provisioning and usage-based billing. It connects Zuora, Salesforce and a Unified Provisioning Service in front of 7+ sovereign data centers.",
    highlights: [
      "Designed event-driven ingestion of Zuora order-action callouts with idempotent processing keyed on order number and order action, parking of out-of-order events, dead-lettering and replay-safe recovery, so provisioning stays correct under retries and duplicates.",
      "Set the API contract and ownership boundaries with the provisioning team: full-subscription payloads, region-level status, failed-region retries and asynchronous callbacks, with commercial data in the middleware and tenant data in the provisioning service.",
      "Defined scheduling rules for future-dated subscription changes: provision only completed orders on active subscriptions once the effective date arrives, and merge same-day events into a single sync job.",
      "Built the usage pipeline: scheduled, all-or-nothing pulls of consumption from the data centers, with overage uploaded to Zuora for billing and to Salesforce to open upsell opportunities.",
      "Run the platform layer for the middleware on our own infrastructure: self-hosted Windmill and PostgreSQL, separate dev and prod environments, monitoring, logging and auditing, and secrets management for the Zuora, Salesforce and provisioning integrations, to meet compliance requirements.",
      "Contributed to the Control Plane design that federates 7+ sovereign data centers behind a single identity, routing, provisioning and usage-reporting surface, including multi-region provisioning status and retry behavior.",
      "Designed job orchestration on Windmill, with suspend and resume for provisioning callbacks and scheduled flows, and documented the trade-offs in architecture reviews.",
    ],
    stack: ["Node.js", "PostgreSQL", "REST/OpenAPI", "Zuora", "Salesforce", "Windmill", "Self-hosted infrastructure", "Secrets management", "Event-driven architecture"],
  },
  {
    title: "Senior Full-stack Developer",
    company: "IBM",
    period: "Aug 2022 – Apr 2026",
    summary:
      "I owned full-stack delivery of customer-facing banking reward platforms, from Figma epics to TypeScript UI, Node.js APIs and BFFs, and the release plan, and set architecture patterns across several teams.",
    highlights: [
      "Built and operated Node.js microservices and BFF layers with versioned OpenAPI contracts, aggregating multiple downstream systems with resilient aggregation, pagination and caching.",
      "Defined target patterns for the frontend, BFF and service layers across multi-team initiatives, and aligned teams on API contracts and rollout strategy.",
      "Owned CI/CD (Jenkins, Bitbucket) from local validation through OpenShift and Kubernetes deployments, adding linting, TypeScript strictness and contract validation, which improved code quality by about 35%.",
      "Built and deployed cloud-native services on AWS (Lambda, API Gateway, SQS, ECS, S3) with infrastructure as code in CloudFormation, and on Azure (Functions, APIM), with CloudWatch and Azure Monitor for observability and alerting.",
      "Managed API gateway and platform integration across Apigee, AWS API Gateway and Azure APIM: routing, versioned contracts and traffic policies across services and environments.",
      "Established a shared design system (Storybook, design tokens, accessibility standards) that cut UI rework by about 40% across 3 teams.",
      "Improved latency and throughput on high-traffic flows by profiling hot paths, shrinking payloads and optimizing backend aggregation, and improved Core Web Vitals on a flight schedule platform with server-side rendering.",
    ],
    stack: ["TypeScript", "React", "Node.js", "OpenAPI", "PostgreSQL", "Kubernetes", "OpenShift", "Jenkins", "AWS", "CloudFormation", "Azure", "Apigee"],
  },
  {
    title: "Full Stack Developer",
    company: "Bank of Montreal",
    period: "May 2022 – Aug 2022",
    summary:
      "I designed and delivered Node.js REST APIs for credit card services, normalizing customer and transaction data from several sources into one domain layer for analytics and reporting.",
    highlights: [
      "Defined OpenAPI contracts for rewards integrations and implemented authentication and authorization (JWT, RBAC, encryption) to audit and compliance requirements.",
      "Containerized and deployed services (Docker, Kubernetes) through Jenkins pipelines, and set up Prometheus and Grafana monitoring, dashboards and alerting with the DevOps team.",
    ],
    stack: ["Node.js", "OpenAPI", "PostgreSQL", "Docker", "Kubernetes", "Prometheus", "Grafana", "Jenkins"],
  },
  {
    title: "Software Engineer",
    company: "Accenture",
    period: "Jan 2020 – Nov 2020",
    summary:
      "I built a health insurance premium calculator in React, TypeScript and Node.js (Express): a multi-step, validated flow with 50+ parameters and real-time computation.",
    highlights: [
      "Documented the REST endpoints with predictable contracts in Swagger, which sped up integration and acceptance testing.",
      "Improved perceived performance on low-end devices by minimizing re-renders, debouncing events and caching.",
    ],
    stack: ["TypeScript", "React", "Node.js", "Express", "OpenAPI", "MySQL"],
  },
  {
    title: "Full Stack Developer",
    company: "Tata Consultancy Services",
    period: "Sep 2015 – Dec 2019",
    summary:
      "I delivered features for an e-commerce SaaS platform during its migration from a monolith to service-oriented architecture, and helped define the domain boundaries (catalog, checkout, users) that allowed independent releases.",
    highlights: [
      "Scaled checkout and catalog APIs for peak events with caching, query and index optimization, and removal of N+1 aggregation patterns.",
      "Reduced average page load time by about 40% on revenue-critical pages through code-splitting, lazy loading and image optimization.",
      "Built Node.js services and platform components, strengthening session handling and API security with JWT, rate limiting and defensive validation.",
      "Added automated tests for core user journeys (Jest, React Testing Library, Cypress) to reduce regressions across distributed teams.",
    ],
    stack: ["Node.js", "Angular", "MySQL", "Jenkins", "Prometheus", "Grafana", "Jest", "Cypress"],
  },
];

export interface Degree {
  degree: string;
  field: string;
  school: string;
  location?: string;
  /** Shown as written, for example "Graduated Apr 2022". */
  period: string;
  focus: string[];
}

/** Shown under the experience timeline. Leave empty to hide it. */
export const education: Degree[] = [
  {
    degree: "Master of Science",
    field: "Computer Science",
    school: "University of Alberta",
    location: "Canada",
    period: "Graduated Apr 2022",
    focus: ["Machine Learning", "Computer Vision", "Deep Learning", "CNNs", "Python", "Three.js", "Plotly", "Unity"],
  },
];
