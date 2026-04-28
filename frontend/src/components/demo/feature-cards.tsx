import { motion } from "framer-motion"
import {
  Zap,
  Database,
  Shield,
  Palette,
  Code2,
  Rocket,
} from "lucide-react"
import type { ReactNode } from "react"

interface FeatureProps {
  icon: ReactNode
  title: string
  description: string
  tag: string
  delay?: number
}

function Feature({ icon, title, description, tag, delay = 0 }: FeatureProps) {
  return (
    <motion.div
      className="feature-card rounded-lg p-6 bg-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="size-9 rounded-md bg-primary/10 text-primary flex items-center justify-center">
          {icon}
        </div>
        <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-primary/10 text-primary border border-primary/20">
          {tag}
        </span>
      </div>
      <h3 className="text-base font-semibold mb-2 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </motion.div>
  )
}

export function FeatureCards() {
  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">开箱即用，没有废话</h2>
          <p className="text-muted-foreground text-base">
            每一个模块都是比赛实战中反复验证过的
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Feature
            icon={<Zap className="size-4" />}
            title="极速全栈架构"
            description="React 19 + Vite 8 前端秒级热更新，FastAPI 后端异步驱动。Vite 代理自动打通 /api，CORS 已配置。"
            tag="核心"
          />
          <Feature
            icon={<Shield className="size-4" />}
            title="全链路类型安全"
            description="TypeScript 6 + Pydantic v2 + Zod 4，从表单到 API 响应，类型安全贯穿始终，数据流滴水不漏。"
            tag="质量"
          />
          <Feature
            icon={<Database className="size-4" />}
            title="零配置数据库"
            description="SQLite 开箱即用，Alembic 迁移已就绪。一条 make makemigration 搞定建表，切 PostgreSQL 只改一行配置。"
            tag="数据"
          />
          <Feature
            icon={<Palette className="size-4" />}
            title="UI 组件齐全"
            description="Shadcn/ui 组件库 + Tailwind CSS v4 + 暗色/亮色双主题。Framer Motion 动画引擎，让你的演示不平庸。"
            tag="界面"
          />
          <Feature
            icon={<Code2 className="size-4" />}
            title="规范工程架构"
            description="后端 Router → Service → Model 三层分离。前端 TanStack Query + Hooks 统一数据层，Zustand 管理状态。"
            tag="架构"
          />
          <Feature
            icon={<Rocket className="size-4" />}
            title="30 秒启动"
            description="make install && make dev，两条命令，前端 5173 + 后端 8000 同时就绪。健康检查、API 文档开箱可用。"
            tag="效率"
          />
        </div>
      </div>
    </section>
  )
}
