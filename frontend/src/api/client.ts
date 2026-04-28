import Ky, { type AfterResponseHook, type BeforeRequestHook } from "ky"
import { useAuthStore } from "@/stores/auth"

let isRefreshing = false
let refreshPromise: Promise<string | null> | null = null

async function refreshAccessToken(): Promise<string | null> {
  const { refreshToken } = useAuthStore.getState()
  if (!refreshToken) return null

  try {
    const res = await fetch("/api/v1/auth/refresh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
    })
    if (!res.ok) return null

    const data = await res.json()
    useAuthStore.getState().setTokens(data.access_token, data.refresh_token)
    return data.access_token
  } catch {
    return null
  }
}

const beforeRequestHook: BeforeRequestHook = ({ request }) => {
  request.headers.set("Accept", "application/json")
  const token = useAuthStore.getState().token
  if (token) {
    request.headers.set("Authorization", `Bearer ${token}`)
  }
}

const afterResponseHook: AfterResponseHook = async ({ request, response }) => {
  if (response.status !== 401) return response

  // 尝试刷新 token
  if (!isRefreshing) {
    isRefreshing = true
    refreshPromise = refreshAccessToken().finally(() => {
      isRefreshing = false
    })
  }

  const newToken = await refreshPromise
  if (!newToken) {
    // 刷新失败，登出
    useAuthStore.getState().logout()
    return response
  }

  // 用新 token 重试原始请求
  request.headers.set("Authorization", `Bearer ${newToken}`)
  return Ky(request)
}

export const apiClient = Ky.create({
  prefix: "/api/v1",
  timeout: 10000,
  hooks: {
    beforeRequest: [beforeRequestHook],
    afterResponse: [afterResponseHook],
  },
})
