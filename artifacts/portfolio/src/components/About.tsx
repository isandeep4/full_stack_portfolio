import { motion } from "framer-motion";
import { Workflow, Layers, Boxes } from "lucide-react";

export function About() {
  return (
    <section className="py-24 relative" id="about">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">About Me</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              I am a senior full-stack engineer with nine years across frontend, backend and infrastructure. I build the interface, the service behind it and the platform both run on, and I care most about where those three meet.
            </p>
            <p>
              Today I architect subscription provisioning and usage-based billing middleware for a multi-data-center SaaS platform at Keepit. Before that I built banking platforms at IBM, from the React UI and Node.js BFFs to the Kubernetes, AWS and Azure deployments underneath. On the side I build things like a thread-safe cache and an event bus from scratch, to understand those problems properly.
            </p>
            <p>
              I start from the design: what the system must guarantee, what it gives up to do so, and how it fails. Then I write the code.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid gap-6"
          >
            <div className="p-6 rounded-xl border border-border bg-card flex gap-4 hover:border-primary/50 transition-colors duration-300">
              <Workflow className="h-6 w-6 text-primary shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Design before code</h3>
                <p className="text-sm text-muted-foreground">Guarantees, trade-offs and failure modes are written down before the first commit.</p>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card flex gap-4 hover:border-primary/50 transition-colors duration-300">
              <Layers className="h-6 w-6 text-primary shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">End-to-end ownership</h3>
                <p className="text-sm text-muted-foreground">From the React component to the API contract to the data store behind it.</p>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card flex gap-4 hover:border-primary/50 transition-colors duration-300">
              <Boxes className="h-6 w-6 text-primary shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Platform thinking</h3>
                <p className="text-sm text-muted-foreground">Shared building blocks with small APIs, so the next feature is cheaper than the last.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
