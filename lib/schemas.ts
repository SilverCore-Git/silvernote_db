import { z } from 'zod';

export const NoteSchema = z.object({
  uuid: z.string().min(1),
  icon: z.string().optional(),
  pinned: z.boolean().default(false),
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  date: z.string(),
  user_id: z.string().min(1, 'User ID is required'),
  lastSaveAt: z.string().optional(),
  tags: z.array(z.number()).default([]),
  updated_at: z.number().optional(),
  content_type: z.string().optional(),
});

export const NoteUpdateSchema = NoteSchema.partial();

export const TagSchema = z.object({
  uuid: z.string().min(1),
  id: z.number(),
  active: z.boolean().default(true),
  name: z.string().min(1, 'Tag name is required'),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format'),
  user_id: z.string().min(1, 'User ID is required'),
});

export const TagUpdateSchema = TagSchema.partial();

export const PaginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().optional(),
  user_id: z.string().optional(),
});

export type Note = z.infer<typeof NoteSchema>;
export type NoteUpdate = z.infer<typeof NoteUpdateSchema>;
export type Tag = z.infer<typeof TagSchema>;
export type TagUpdate = z.infer<typeof TagUpdateSchema>;
export type PaginationParams = z.infer<typeof PaginationSchema>;
