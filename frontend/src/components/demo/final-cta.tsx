import { motion } from "framer-motion"
import { ArrowRight, Terminal } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            开始你的竞赛项目
          </h2>
          <p className="text-muted-foreground text-base mb-8">
            复制、安装、启动，三步到位
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <Link to="/demo">
              <Button size="lg" className="gap-2 text-sm h-10 px-6 font-semibold">
                <Terminal className="size-4" />
                在线演示
                <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-chart-3 animate-pulse" />
            make install && make dev
          </div>
        </motion.div>
      </div>
    </section>
  )
}
