import { motion } from "framer-motion"
import { Activity, CheckCircle2, Loader2, XCircle } from "lucide-react"
import { useHealthCheck, useItems } from "@/api/queries/items"
import { Badge } from "@/components/ui/badge"

export function ApiDemo() {
  const health = useHealthCheck()
  const items = useItems(1, 10)

  const isHealthy = health.data?.status === "ok"
  const hasItems = items.data && items.data.items.length > 0

  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">实时状态</h2>
          <p className="text-muted-foreground text-sm">后端服务监控，API 连接状态实时可查</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div className="terminal rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
              <div className="w-2.5 h-2.5 rounded-full bg-destructive" />
              <div className="w-2.5 h-2.5 rounded-full bg-chart-4" />
              <div className="w-2.5 h-2.5 rounded-full bg-chart-3" />
              <span className="ml-3 text-[11px] text-muted-foreground font-mono">api-monitor</span>
            </div>

            <div className="p-5 space-y-3 text-sm font-mono">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="text-primary">GET</span>
                  <span className="text-muted-foreground">/api/v1/health</span>
                </div>
                <div className="flex items-center gap-2">
                  {health.isLoading ? <Loader2 className="size-3.5 text-muted-foreground animate-spin" />
                    : isHealthy ? <CheckCircle2 className="size-3.5 text-chart-3" />
                    : <XCircle className="size-3.5 text-destructive" />}
                  <Badge variant={isHealthy ? "default" : "destructive"} className="text-[10px] font-mono h-5">
                    {health.isLoading ? "..." : isHealthy ? "200 OK" : "ERROR"}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="text-primary">GET</span>
                  <span className="text-muted-foreground">/api/v1/items</span>
                </div>
                <div className="flex items-center gap-2">
                  {items.isLoading ? <Loader2 className="size-3.5 text-muted-foreground animate-spin" />
                    : hasItems ? <CheckCircle2 className="size-3.5 text-chart-3" />
                    : items.isError ? <XCircle className="size-3.5 text-destructive" />
                    : <Activity className="size-3.5 text-chart-4" />}
                  <Badge variant={items.isLoading ? "secondary" : hasItems ? "default" : items.isError ? "destructive" : "outline"} className="text-[10px] font-mono h-5">
                    {items.isLoading ? "..." : hasItems ? `${items.data!.total} 条` : items.isError ? "ERR" : "空"}
                  </Badge>
                </div>
              </div>

              {health.data && (
                <div className="pt-2">
                  <span className="text-[11px] text-muted-foreground">// 响应</span>
                  <pre className="text-[12px] text-chart-3 mt-1 leading-relaxed">{JSON.stringify(health.data, null, 2)}</pre>
                </div>
              )}

              <div className="flex items-center gap-2 pt-1 text-[11px] text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-chart-3 animate-pulse" />
                自动刷新 · 30s
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
