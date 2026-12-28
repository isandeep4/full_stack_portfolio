import { motion } from "framer-motion";
import type { ComponentType } from "react";
import { Cloud, Boxes } from "lucide-react";
import {
  SiTypescript, SiReact, SiNextdotjs, SiAngular, SiRedux, SiStorybook, SiTailwindcss,
  SiNodedotjs, SiExpress, SiOpenapiinitiative, SiGraphql, SiPython,
  SiPostgresql, SiMysql, SiMongodb,
  SiKubernetes, SiRedhatopenshift, SiDocker, SiJenkins, SiPrometheus, SiGrafana,
  SiJest, SiTestinglibrary, SiCypress,
} from "react-icons/si";

function JavaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0 0-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.749-.890 1.254-.998.527-.114.828-.93.828-.093-1.549-.825-6.269 1.342-2.693 1.922 9.765 1.582 17.813-.713 15.027-1.855M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0 0 .07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832 0 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.189-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639"/>
    </svg>
  );
}

interface Skill {
  name: string;
  icon: ComponentType<{ className?: string }>;
}

const layers: { layer: string; summary: string; skills: Skill[] }[] = [
  {
    layer: "Frontend",
    summary: "Interfaces and client state",
    skills: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Angular", icon: SiAngular },
      { name: "Redux", icon: SiRedux },
      { name: "Storybook", icon: SiStorybook },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    layer: "Backend",
    summary: "Services, APIs and integration",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "Java", icon: JavaIcon },
      { name: "REST / OpenAPI", icon: SiOpenapiinitiative },
      { name: "GraphQL", icon: SiGraphql },
      { name: "Python", icon: SiPython },
    ],
  },
  {
    layer: "Data",
    summary: "Storage and modelling",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    layer: "Infrastructure",
    summary: "Cloud, containers, CI/CD and observability",
    skills: [
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "OpenShift", icon: SiRedhatopenshift },
      { name: "Docker", icon: SiDocker },
      { name: "AWS", icon: Cloud },
      { name: "Azure", icon: Cloud },
      { name: "CloudFormation", icon: Boxes },
      { name: "Jenkins", icon: SiJenkins },
      { name: "Prometheus", icon: SiPrometheus },
      { name: "Grafana", icon: SiGrafana },
    ],
  },
  {
    layer: "Quality",
    summary: "Testing across the stack",
    skills: [
      { name: "Jest", icon: SiJest },
      { name: "Testing Library", icon: SiTestinglibrary },
      { name: "Cypress", icon: SiCypress },
    ],
  },
];

const concepts = [
  "Event-driven architecture",
  "Idempotent processing",
  "Retry and dead letter queues",
  "Multi-region provisioning",
  "Contract-first APIs",
  "BFF and middleware layers",
  "Infrastructure as code",
  "Secrets management",
  "Caching and eviction",
  "Concurrency control",
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export function Skills() {
  return (
    <section className="py-24 relative" id="skills">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Across the Stack</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            What I reach for at each layer, from the browser down to the runtime the services sit on.
          </p>
        </div>

        <div className="space-y-8">
          {layers.map(({ layer, summary, skills }) => (
            <div key={layer} className="grid md:grid-cols-[10rem_1fr] gap-4 md:gap-8 items-start">
              <div>
                <h3 className="font-semibold text-foreground">{layer}</h3>
                <p className="text-sm text-muted-foreground mt-1">{summary}</p>
              </div>
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-wrap gap-3"
              >
                {skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={item}
                    className="flex items-center gap-2.5 px-4 py-3 bg-card border border-border rounded-xl hover:border-primary/50 transition-colors group cursor-default"
                    data-testid={`card-skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                  >
                    <skill.icon className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
                    <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
            Design topics I have worked on in production and in my own projects
          </p>
          <div className="flex flex-wrap gap-2">
            {concepts.map((concept) => (
              <span
                key={concept}
                className="text-xs font-mono px-3 py-1.5 rounded-md bg-card border border-border text-muted-foreground"
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
