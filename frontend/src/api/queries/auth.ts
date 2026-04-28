import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { apiClient } from "@/api/client"
import type { Token, User, UserLogin, UserRegister } from "@/types"

export function useLogin() {
  return useMutation({
    mutationFn: async (data: UserLogin) => {
      return apiClient.post("auth/login", { json: data }).json<Token>()
    },
  })
}

export function useRegister() {
  return useMutation({
    mutationFn: async (data: UserRegister) => {
      return apiClient.post("auth/register", { json: data }).json<User>()
    },
  })
}

export function useRefreshToken() {
  return useMutation({
    mutationFn: async (refreshToken: string) => {
      return apiClient.post("auth/refresh", { json: { refresh_token: refreshToken } }).json<Token>()
    },
  })
}

export function useMe(enabled = true) {
  return useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      return apiClient.get("auth/me").json<User>()
    },
    enabled,
    retry: false,
  })
}
