import { Zap } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="border-t border-border py-6 mt-auto">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Zap className="size-3 text-primary" />
            <span>Vibe Coding 竞赛脚手架</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {["React 19", "FastAPI", "TypeScript", "Tailwind v4"].map(
              (tech) => (
                <span key={tech} className="px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground border border-border rounded">
                  {tech}
                </span>
              ),
            )}
          </div>
          <Separator className="max-w-[200px] opacity-30" />
          <p className="text-[10px] text-muted-foreground">
            MIT License
          </p>
        </div>
      </div>
    </footer>
  )
}
