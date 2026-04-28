import { motion } from "framer-motion"

const techStack = [
  { name: "React", version: "19", color: "var(--chart-2)" },
  { name: "Vite", version: "8", color: "var(--primary)" },
  { name: "TypeScript", version: "6", color: "var(--chart-2)" },
  { name: "Tailwind", version: "v4", color: "var(--chart-2)" },
  { name: "Framer Motion", version: "12", color: "var(--chart-5)" },
  { name: "Shadcn/ui", version: "", color: "var(--foreground)" },
  { name: "TanStack Query", version: "5", color: "var(--destructive)" },
  { name: "Zustand", version: "5", color: "var(--chart-4)" },
  { name: "FastAPI", version: "", color: "var(--chart-3)" },
  { name: "SQLAlchemy", version: "2.0", color: "var(--destructive)" },
  { name: "Pydantic", version: "v2", color: "var(--primary)" },
  { name: "Alembic", version: "", color: "var(--chart-4)" },
]

export function TrustSection() {
  return (
    <section className="py-20 px-4 border-y border-border">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">技术栈</h2>
          <p className="text-sm text-muted-foreground">选型讲究，不多不少</p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              className="feature-card rounded-lg p-3 bg-card text-center"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
            >
              <div className="text-xs font-mono text-muted-foreground mb-1">
                {tech.version || "—"}
              </div>
              <div className="text-sm font-semibold" style={{ color: tech.color }}>
                {tech.name}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 快速启动 */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-sm text-muted-foreground mb-4">快速启动</p>
          <div className="inline-flex items-center gap-6 flex-wrap justify-center">
            <code className="px-4 py-2 rounded-md bg-card border border-border text-sm font-mono">
              <span className="text-primary">$</span> make install
            </code>
            <code className="px-4 py-2 rounded-md bg-card border border-border text-sm font-mono">
              <span className="text-primary">$</span> make dev
            </code>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
