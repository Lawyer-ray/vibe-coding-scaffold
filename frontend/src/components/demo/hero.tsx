import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Terminal } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

const LINES = [
  { text: "$ git clone <scaffold> && cd game", delay: 0 },
  { text: "$ make install && make dev", delay: 1500 },
  { text: "", delay: 3000 },
  { text: "✓ Frontend  http://localhost:5173", delay: 3200, className: "text-chart-3" },
  { text: "✓ Backend   http://localhost:8000", delay: 3600, className: "text-chart-3" },
  { text: "✓ API Docs  http://localhost:8000/docs", delay: 4000, className: "text-chart-3" },
  { text: "", delay: 4400 },
  { text: "🚀 Ready to code!", delay: 4600, className: "text-primary font-semibold" },
]

function TypingCode() {
  const [visibleLines, setVisibleLines] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (visibleLines >= LINES.length) {
      return
    }

    const line = LINES[visibleLines]
    const timer = setTimeout(() => {
      if (line.text === "") {
        if (visibleLines + 1 >= LINES.length) {
          setDone(true)
        }
        setVisibleLines(visibleLines + 1)
      } else {
        let charIdx = 0
        setCurrentText("")
        const typeInterval = setInterval(() => {
          if (charIdx < line.text.length) {
            setCurrentText(line.text.slice(0, charIdx + 1))
            charIdx++
          } else {
            clearInterval(typeInterval)
            const nextLine = visibleLines + 1
            setTimeout(() => {
              if (nextLine >= LINES.length) {
                setDone(true)
              }
              setVisibleLines(nextLine)
            }, 200)
          }
        }, 30)
        return () => clearInterval(typeInterval)
      }
    }, line.delay === 0 ? 600 : 400)

    return () => clearTimeout(timer)
  }, [visibleLines])

  return (
    <div className="code-block p-5 text-sm leading-7 overflow-hidden">
      {LINES.slice(0, visibleLines).map((line, i) => (
        <div key={i} className={line.className || "text-muted-foreground"}>
          {line.text}
        </div>
      ))}
      {visibleLines < LINES.length && LINES[visibleLines].text !== "" && (
        <div className={LINES[visibleLines].className || "text-muted-foreground"}>
          {currentText}
          <span className="cursor-blink text-primary">▎</span>
        </div>
      )}
      {done && (
        <div className="text-muted-foreground">
          <span className="cursor-blink text-primary">▎</span>
        </div>
      )}
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* 网格背景 */}
      <div className="absolute inset-0 grid-bg" />

      {/* 顶部渐变 */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/[0.06] rounded-full blur-[120px] -z-10" />

      <div className="mx-auto max-w-5xl relative">
        <div className="text-center mb-14">
          {/* 标签 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-6 bg-primary/10 text-primary border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-chart-3 animate-pulse" />
              Vibe Coding 竞赛脚手架 v1.0
            </span>
          </motion.div>

          {/* 大标题 */}
          <motion.h1
            className="text-5xl sm:text-7xl font-bold tracking-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            复制即用
            <br />
            <span className="text-primary">极速出赛</span>
          </motion.h1>

          {/* 说明 */}
          <motion.p
            className="text-lg text-muted-foreground max-w-xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            React 19 + FastAPI 全栈脚手架，开箱即用
            <br />
            把时间花在写业务上，不是搭环境上
          </motion.p>

          {/* CTA */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to="/demo">
              <Button size="lg" className="gap-2 text-sm h-10 px-6 font-semibold">
                <Terminal className="size-4" />
                在线演示
                <ArrowRight className="size-3.5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="gap-2 text-sm h-10 px-6" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                GitHub →
              </a>
            </Button>
          </motion.div>
        </div>

        {/* 终端动画 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <TypingCode />
        </motion.div>
      </div>
    </section>
  )
}
