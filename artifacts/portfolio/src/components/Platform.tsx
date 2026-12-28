import { motion } from "framer-motion";
import { ArrowRight, Database, Radio, Network, type LucideIcon } from "lucide-react";
import { Link } from "wouter";

interface Primitive {
  icon: LucideIcon;
  title: string;
  body: string;
  href: string;
}

const primitives: Primitive[] = [
  {
    icon: Database,
    title: "Caching layer",
    body: "A generic Cache<K, V> in front of any DataSource: SQL, NoSQL or a REST API. Services get TTL, eviction and persistence without writing them again.",
    href: "/project/distributed-cache",
  },
  {
    icon: Radio,
    title: "Event backbone",
    body: "Topics, push and pull subscribers, replay, retry and a dead letter queue. Publishers and subscribers only know the topic, never each other.",
    href: "/project/event-bus",
  },
  {
    icon: Network,
    title: "API edge",
    body: "Server-side routes own the secrets and the third-party calls. Clients talk to one typed surface: REST for commands, GraphQL for dashboard reads.",
    href: "/project/carbon-footprint",
  },
];

const pipeline = [
  { step: "OpenAPI 3.1 spec", detail: "One contract, written first" },
  { step: "Orval codegen", detail: "Runs from the spec" },
  { step: "React Query hooks", detail: "Typed client for the UI" },
  { step: "Zod schemas", detail: "Runtime validation" },
  { step: "Express 5 API", detail: "Structured pino logs" },
];

export function Platform() {
  return (
    <section className="py-24 relative" id="platform">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Platform</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            I build and run the parts other code stands on. At work that has meant self-hosted orchestration with
            monitoring, auditing and secrets management, CI/CD into Kubernetes and OpenShift, and infrastructure as
            code on AWS. The same thinking shows up in my own projects.
          </p>
        </div>

        <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">Building blocks</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {primitives.map(({ icon: Icon, title, body, href }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Link
                href={href}
                className="group flex h-full flex-col p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors"
              >
                <Icon className="h-6 w-6 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                <ArrowRight className="h-4 w-4 mt-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
          How this site's workspace is wired
        </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="p-6 rounded-xl border border-border bg-card"
        >
          <ol className="flex flex-col md:flex-row md:items-stretch gap-3">
            {pipeline.map(({ step, detail }, i) => (
              <li key={step} className="flex md:flex-1 items-center gap-3">
                <div className="flex-1 rounded-lg border border-border bg-background px-3 py-3">
                  <div className="text-sm font-semibold text-foreground">{step}</div>
                  <div className="text-xs text-muted-foreground mt-1">{detail}</div>
                </div>
                {i < pipeline.length - 1 && (
                  <ArrowRight className="hidden md:block h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                )}
              </li>
            ))}
          </ol>
          <p className="text-sm text-muted-foreground leading-relaxed mt-6">
            The repository is a pnpm workspace in TypeScript. The API contract lives in one OpenAPI file, and the
            client hooks and validation schemas are generated from it, so a change to an endpoint shows up as a type
            error in the UI instead of a bug in production. Shared packages hold the generated client, the schemas and
            a Drizzle data layer for PostgreSQL.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
