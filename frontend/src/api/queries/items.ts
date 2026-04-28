import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { apiClient } from "@/api/client"
import type { Item, ItemCreate, ItemUpdate, PaginatedResponse, UploadResponse } from "@/types"

export function useItems(page = 1, pageSize = 20) {
  return useQuery({
    queryKey: ["items", page, pageSize],
    queryFn: async () => {
      return apiClient.get(`items?page=${page}&page_size=${pageSize}`).json<PaginatedResponse<Item>>()
    },
  })
}

export function useItem(id: number) {
  return useQuery({
    queryKey: ["items", id],
    queryFn: async () => {
      return apiClient.get(`items/${id}`).json<Item>()
    },
    enabled: !!id,
  })
}

export function useCreateItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: ItemCreate) => {
      return apiClient.post("items", { json: data }).json<Item>()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["items"] })
    },
  })
}

export function useUpdateItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: ItemUpdate }) => {
      return apiClient.put(`items/${id}`, { json: data }).json<Item>()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["items"] })
    },
  })
}

export function useDeleteItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      return apiClient.delete(`items/${id}`).json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["items"] })
    },
  })
}

export function useHealthCheck() {
  return useQuery({
    queryKey: ["health"],
    queryFn: async () => {
      return apiClient.get("health").json<{ status: string; message: string }>()
    },
    refetchInterval: 30000,
  })
}

export function useUploadFile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData()
      formData.append("file", file)
      return apiClient.post("upload", { body: formData }).json<UploadResponse>()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["items"] })
    },
  })
}
