import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Trash2, Plus, RefreshCw, Edit3, X, Check } from "lucide-react"
import { format } from "date-fns"
import { toast } from "sonner"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Pagination } from "@/components/demo/pagination"
import {
  useItems,
  useCreateItem,
  useUpdateItem,
  useDeleteItem,
} from "@/api/queries/items"
import { itemCreateSchema, type ItemCreateForm } from "@/validators/item"
import { useAuthStore } from "@/stores/auth"
import type { Item } from "@/types"

function ItemCard({
  item,
  onEdit,
  onDelete,
  isDeleting,
  canEdit,
}: {
  item: Item
  onEdit: (item: Item) => void
  onDelete: (id: number) => void
  isDeleting: boolean
  canEdit: boolean
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="border-border hover:border-primary transition-colors duration-200">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base">{item.title}</CardTitle>
            {canEdit && (
              <div className="flex items-center gap-1 shrink-0">
                <Button variant="ghost" size="icon" className="size-7" onClick={() => onEdit(item)}>
                  <Edit3 className="size-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-7 text-destructive hover:text-destructive"
                  onClick={() => onDelete(item.id)}
                  disabled={isDeleting}
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            )}
          </div>
          {item.description && (
            <CardDescription className="line-clamp-2">{item.description}</CardDescription>
          )}
        </CardHeader>
        <CardContent className="pt-0">
          <Badge variant="outline" className="text-xs font-mono">
            {format(new Date(item.created_at), "yyyy-MM-dd HH:mm")}
          </Badge>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function EditItemForm({
  item,
  onSave,
  onCancel,
  isSaving,
}: {
  item: Item
  onSave: (id: number, data: { title: string; description?: string | null }) => void
  onCancel: () => void
  isSaving: boolean
}) {
  const { register, handleSubmit } = useForm({
    defaultValues: { title: item.title, description: item.description || "" },
  })

  return (
    <Card className="border-primary/30">
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit((data) => onSave(item.id, data))} className="space-y-3">
          <Input {...register("title")} placeholder="标题" />
          <Textarea {...register("description")} placeholder="描述" rows={2} />
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={isSaving} className="gap-1">
              <Check className="size-3.5" /> 保存
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={onCancel} className="gap-1">
              <X className="size-3.5" /> 取消
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default function DemoPage() {
  const [page, setPage] = useState(1)
  const { data, isLoading, refetch } = useItems(page, 10)
  const createItem = useCreateItem()
  const updateItem = useUpdateItem()
  const deleteItem = useDeleteItem()
  const [editingId, setEditingId] = useState<number | null>(null)

  const user = useAuthStore((s) => s.user)
  const isLoggedIn = !!user
  const isAdmin = user?.role === "admin"

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ItemCreateForm>({
    resolver: zodResolver(itemCreateSchema),
  })

  const onCreateSubmit = (data: ItemCreateForm) => {
    createItem.mutate(data, {
      onSuccess: () => { toast.success("创建成功"); reset() },
      onError: () => { toast.error("创建失败，请先登录") },
    })
  }

  const handleUpdate = (id: number, data: { title: string; description?: string | null }) => {
    updateItem.mutate({ id, data }, {
      onSuccess: () => { toast.success("更新成功"); setEditingId(null) },
      onError: () => { toast.error("更新失败") },
    })
  }

  const handleDelete = (id: number) => {
    deleteItem.mutate(id, {
      onSuccess: () => { toast.success("删除成功") },
      onError: () => { toast.error("删除失败，无权限") },
    })
  }

  const canEdit = (item: Item) => isAdmin || !!(user && item.owner_id === user.id)

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">CRUD 演示</h1>
              <p className="text-muted-foreground mt-1">
                全栈数据管理，前后端实时联动
                {user && <span className="text-primary"> · {user.username}{isAdmin ? " (管理员)" : ""}</span>}
              </p>
            </div>
            <Button variant="outline" size="icon" onClick={() => refetch()} className="shrink-0">
              <RefreshCw className="size-4" />
            </Button>
          </div>
        </motion.div>

        {/* 创建表单 - 需要登录 */}
        {isLoggedIn && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="border-border mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="size-5 text-primary" /> 创建 Item
                </CardTitle>
                <CardDescription>通过 FastAPI 后端向数据库写入新数据</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onCreateSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <Input {...register("title")} placeholder="输入标题..." className={errors.title ? "border-destructive" : ""} />
                    {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
                  </div>
                  <Textarea {...register("description")} placeholder="描述（可选）..." rows={3} />
                  <Button type="submit" disabled={createItem.isPending} className="gap-2">
                    {createItem.isPending ? <RefreshCw className="size-4 animate-spin" /> : <Plus className="size-4" />}
                    创建
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {!isLoggedIn && (
          <div className="mb-8 p-4 rounded-lg bg-muted text-center text-sm text-muted-foreground">
            请先 <a href="/auth" className="text-primary hover:underline">登录</a> 后再创建数据
          </div>
        )}

        {/* 数据列表 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          <h2 className="text-xl font-semibold mb-4">
            数据列表{" "}
            {data && <Badge variant="secondary" className="ml-2">{data.total}</Badge>}
          </h2>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2, 3].map((i) => <div key={i} className="h-32 rounded-xl border border-border animate-pulse" />)}
            </div>
          ) : data && data.items.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.items.map((item) =>
                  editingId === item.id ? (
                    <EditItemForm key={item.id} item={item} onSave={handleUpdate} onCancel={() => setEditingId(null)} isSaving={updateItem.isPending} />
                  ) : (
                    <ItemCard key={item.id} item={item} onEdit={(i) => setEditingId(i.id)} onDelete={handleDelete} isDeleting={deleteItem.isPending} canEdit={canEdit(item)} />
                  ),
                )}
              </div>
              <Pagination page={data.page} totalPages={data.total_pages} onPageChange={setPage} />
            </>
          ) : (
            <div className="text-center py-12 border border-border rounded-xl">
              <p className="text-muted-foreground">暂无数据，{isLoggedIn ? "在上方创建第一条记录" : "登录后创建"}</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
