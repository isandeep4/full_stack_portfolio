import { motion } from "framer-motion";
import { ArrowRight, GitBranch, History, RefreshCw, Save, Layers, ShieldCheck, type LucideIcon } from "lucide-react";
import { Link } from "wouter";

interface Decision {
  icon: LucideIcon;
  area: string;
  title: string;
  decision: string;
  tradeoff: string;
  source: string;
  href: string;
}

const decisions: Decision[] = [
  {
    icon: GitBranch,
    area: "Concurrency",
    title: "Shard by key instead of locking",
    decision:
      "Every key or topic hashes to one single-threaded executor. Operations on the same key run in order; independent keys never contend for a lock.",
    tradeoff: "A hot key is capped at one thread, so skewed traffic needs a different shard function.",
    source: "Cache · Event Bus",
    href: "/project/distributed-cache",
  },
  {
    icon: History,
    area: "Storage",
    title: "Append-only log, per-consumer offsets",
    decision:
      "Events are never deleted. Each subscriber owns its read offset and can replay from an event ID or seek to a timestamp in O(log n) through a skip-list index.",
    tradeoff: "The log grows without bound until retention or compaction is added.",
    source: "Event Bus",
    href: "/project/event-bus",
  },
  {
    icon: RefreshCw,
    area: "Resilience",
    title: "Retry deliberately, then dead-letter",
    decision:
      "Push deliveries go through a pluggable retry policy (exponential or fixed back-off). Past the attempt limit, the event moves to a dead letter queue that is itself an event bus.",
    tradeoff: "Delivery is at-least-once, so subscriber handlers have to be idempotent.",
    source: "Event Bus",
    href: "/project/event-bus",
  },
  {
    icon: Save,
    area: "Consistency",
    title: "Durability versus latency is a setting",
    decision:
      "Write-through awaits the data source before returning. Write-back returns immediately and persists in the background. The caller picks per cache.",
    tradeoff: "Write-back can lose the most recent writes if the process dies before the flush.",
    source: "Cache",
    href: "/project/distributed-cache",
  },
  {
    icon: Layers,
    area: "Memory",
    title: "Eviction as a strategy, not a rewrite",
    decision:
      "LRU and LFU share one priority queue; only the comparator changes at build time. Expired TTL entries are swept first, then the lowest-priority entry is displaced.",
    tradeoff: "Keeping the queue ordered costs O(log n) on every access.",
    source: "Cache",
    href: "/project/distributed-cache",
  },
  {
    icon: ShieldCheck,
    area: "API boundary",
    title: "Third parties stay behind my own edge",
    decision:
      "A Next.js API route proxies the Climatiq API so the key never reaches the browser. Writes go to AWS Lambda through API Gateway, and the dashboard reads back over GraphQL.",
    tradeoff: "One extra network hop, and the proxy becomes something to cache and rate-limit.",
    source: "Carbon Footprint",
    href: "/project/carbon-footprint",
  },
];

export function SystemDesign() {
  return (
    <section className="py-24 relative" id="system-design">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">System Design</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            The decisions behind the projects below, and what each one costs. Every card links to the case study with
            the code and architecture diagram.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {decisions.map(({ icon: Icon, area, title, decision, tradeoff, source, href }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 2) * 0.1 }}
            >
              <Link
                href={href}
                className="group flex h-full flex-col p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors"
                data-testid={`card-design-${i}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    <Icon className="h-4 w-4 text-primary" />
                    {area}
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{source}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{decision}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-auto pt-4 border-t border-border">
                  <span className="font-mono text-xs uppercase tracking-widest text-foreground mr-2">Trade-off</span>
                  {tradeoff}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Read the case study
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
