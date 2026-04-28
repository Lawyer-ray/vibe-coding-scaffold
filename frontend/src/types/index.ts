export interface Item {
  id: number
  title: string
  description: string | null
  owner_id: number | null
  created_at: string
  updated_at: string | null
}

export interface ItemCreate {
  title: string
  description?: string | null
}

export interface ItemUpdate {
  title?: string
  description?: string | null
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  page_size: number
  total_pages: number
}

export interface User {
  id: number
  username: string
  email: string
  role: "user" | "admin"
  is_active: boolean
  created_at: string
}

export interface UserRegister {
  username: string
  email: string
  password: string
}

export interface UserLogin {
  username: string
  password: string
}

export interface Token {
  access_token: string
  refresh_token: string
  token_type: string
}

export interface UploadResponse {
  filename: string
  original_name: string
  size: number
  url: string
}
