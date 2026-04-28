import { Link, useLocation } from "react-router-dom"
import { Zap, Home, FlaskConical, LogIn, LogOut, User } from "lucide-react"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/stores/auth"

export function Header() {
  const location = useLocation()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <Zap className="size-4 text-primary transition-transform group-hover:scale-110" />
          <span className="text-sm font-bold text-primary">Vibe Game</span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            to="/"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors cursor-pointer ${
              location.pathname === "/" ? "text-foreground bg-secondary" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            }`}
          >
            <Home className="size-3.5" /> 首页
          </Link>
          <Link
            to="/demo"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors cursor-pointer ${
              location.pathname === "/demo" ? "text-foreground bg-secondary" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            }`}
          >
            <FlaskConical className="size-3.5" /> 演示
          </Link>
          <div className="w-px h-4 bg-border mx-1" />
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <User className="size-3" />
                {user.username}
                {user.role === "admin" && <span className="text-primary">(管理员)</span>}
              </span>
              <Button variant="ghost" size="icon" className="size-7" onClick={logout} title="退出登录">
                <LogOut className="size-3.5" />
              </Button>
            </div>
          ) : (
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="gap-1.5 text-sm">
                <LogIn className="size-3.5" /> 登录
              </Button>
            </Link>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
