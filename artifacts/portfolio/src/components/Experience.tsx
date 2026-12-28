import { motion } from "framer-motion";
import { ExternalLink, GraduationCap } from "lucide-react";
import { experience, education } from "@/data/experience";

export function Experience() {
  if (experience.length === 0) return null;

  return (
    <section className="py-24 relative" id="experience">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Experience</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Where I have worked, what I owned there and what came of it.
          </p>
        </div>

        <ol className="relative border-l border-border ml-2 space-y-12">
          {experience.map((role, i) => (
            <motion.li
              key={`${role.company}-${role.period}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
              className="relative pl-8"
              data-testid={`item-experience-${i}`}
            >
              <span
                className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background ${
                  role.current ? "bg-primary" : "bg-muted-foreground"
                }`}
                aria-hidden
              />

              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-3">
                <h3 className="text-lg font-semibold text-foreground">
                  {role.title}
                  <span className="text-muted-foreground font-normal"> · </span>
                  {role.url ? (
                    <a
                      href={role.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                    >
                      {role.company}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    role.company
                  )}
                </h3>
                <p className="text-sm font-mono text-muted-foreground shrink-0">
                  {role.period}
                  {role.location && ` · ${role.location}`}
                </p>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-4">{role.summary}</p>

              {role.highlights.length > 0 && (
                <ul className="space-y-2 mb-4">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden />
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}

              {role.stack.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {role.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2 py-0.5 rounded-md bg-card border border-border text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.li>
          ))}
        </ol>

        {education.length > 0 && (
          <div className="mt-16">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">Education</p>
            <div className="space-y-4">
              {education.map((d) => (
                <motion.div
                  key={`${d.school}-${d.degree}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4 }}
                  className="flex gap-4 p-6 rounded-xl border border-border bg-card"
                  data-testid="item-education"
                >
                  <GraduationCap className="h-6 w-6 text-primary shrink-0 mt-0.5" aria-hidden />
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-1">
                      <h3 className="text-lg font-semibold text-foreground">
                        {d.degree}, {d.field}
                      </h3>
                      <p className="text-sm font-mono text-muted-foreground shrink-0">{d.period}</p>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      {d.school}
                      {d.location && `, ${d.location}`}
                    </p>
                    {d.focus.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {d.focus.map((topic) => (
                          <span
                            key={topic}
                            className="text-xs font-mono px-2 py-0.5 rounded-md bg-background border border-border text-muted-foreground"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
