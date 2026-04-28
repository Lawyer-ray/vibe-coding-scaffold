import { useState } from "react"
import { useForm } from "react-hook-form"
import { LogIn, UserPlus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useLogin, useRegister } from "@/api/queries/auth"
import { useAuthStore } from "@/stores/auth"
import type { UserLogin, UserRegister } from "@/types"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const setAuth = useAuthStore((s) => s.setAuth)

  const loginMutation = useLogin()
  const registerMutation = useRegister()

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    reset: resetLogin,
  } = useForm<UserLogin>()

  const {
    register: registerForm,
    handleSubmit: handleRegisterSubmit,
    reset: resetRegister,
  } = useForm<UserRegister>()

  const onLogin = (data: UserLogin) => {
    loginMutation.mutate(data, {
      onSuccess: async (res) => {
        // 用 access_token 获取用户信息
        const meRes = await fetch("/api/v1/auth/me", {
          headers: { Authorization: `Bearer ${res.access_token}` },
        })
        if (meRes.ok) {
          const user = await meRes.json()
          setAuth(res.access_token, res.refresh_token, user)
          toast.success(`欢迎回来，${user.username}`)
        }
      },
      onError: () => {
        toast.error("用户名或密码错误")
      },
    })
  }

  const onRegister = (data: UserRegister) => {
    registerMutation.mutate(data, {
      onSuccess: () => {
        toast.success("注册成功，请登录")
        setIsLogin(true)
        resetRegister()
      },
      onError: () => {
        toast.error("注册失败，用户名或邮箱可能已存在")
      },
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-14">
      <Card className="w-full max-w-md border-border">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">
            {isLogin ? "登录" : "注册"}
          </CardTitle>
          <CardDescription>
            {isLogin ? "登录你的账号" : "创建一个新账号"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLogin ? (
            <form onSubmit={handleLoginSubmit(onLogin)} className="space-y-4">
              <Input {...registerLogin("username", { required: true })} placeholder="用户名" />
              <Input {...registerLogin("password", { required: true })} type="password" placeholder="密码" />
              <Button type="submit" className="w-full gap-2" disabled={loginMutation.isPending}>
                <LogIn className="size-4" />
                {loginMutation.isPending ? "登录中..." : "登录"}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit(onRegister)} className="space-y-4">
              <Input {...registerForm("username", { required: true })} placeholder="用户名（3-50位字母数字下划线）" />
              <Input {...registerForm("email", { required: true })} type="email" placeholder="邮箱" />
              <Input {...registerForm("password", { required: true, minLength: 6 })} type="password" placeholder="密码（至少6位）" />
              <Button type="submit" className="w-full gap-2" disabled={registerMutation.isPending}>
                <UserPlus className="size-4" />
                {registerMutation.isPending ? "注册中..." : "注册"}
              </Button>
            </form>
          )}

          <div className="mt-4 text-center text-sm text-muted-foreground">
            {isLogin ? (
              <>
                还没有账号？
                <button onClick={() => { setIsLogin(false); resetLogin() }} className="text-primary hover:underline ml-1">
                  注册
                </button>
              </>
            ) : (
              <>
                已有账号？
                <button onClick={() => { setIsLogin(true); resetRegister() }} className="text-primary hover:underline ml-1">
                  登录
                </button>
              </>
            )}
          </div>

          {isLogin && (
            <p className="mt-3 text-xs text-center text-muted-foreground">
              默认管理员：admin / admin123
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
