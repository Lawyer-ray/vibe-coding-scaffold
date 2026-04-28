import { z } from "zod"

export const itemCreateSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  description: z.string().max(2000, "Description too long").optional().nullable(),
})

export const itemUpdateSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long").optional(),
  description: z.string().max(2000, "Description too long").optional().nullable(),
})

export type ItemCreateForm = z.infer<typeof itemCreateSchema>
export type ItemUpdateForm = z.infer<typeof itemUpdateSchema>
