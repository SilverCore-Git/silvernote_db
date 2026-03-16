import { z } from 'zod';

export const NoteSchema = z.object({
  uuid: z.string().nullish().default(""), 
  icon: z.string().nullish(),
  pinned: z.boolean().nullish().default(false),
  title: z.string().nullish().default("Untitled"), // Évite les crashs si le titre est vide
  content: z.string().nullish().default(""),
  date: z.string().nullish(),
  user_id: z.string().nullish(),
  lastSaveAt: z.string().nullish(),
  tags: z.array(z.any()).nullish().default([]), // Accepte n'importe quel type dans le tableau
  updated_at: z.number().nullish(),
  content_type: z.string().nullish(),
});

export const NoteUpdateSchema = NoteSchema.partial();

export const TagSchema = z.object({
  uuid: z.string().nullish(),
  id: z.any().nullish(), // Accepte nombre ou string
  active: z.boolean().nullish().default(true),
  name: z.string().nullish().default(""),
  color: z.string().nullish().default("#000000"), // Suppression du Regex strict
  user_id: z.string().nullish(),
});

export const TagUpdateSchema = TagSchema.partial();

export const PaginationSchema = z.object({
  // z.coerce permet de transformer "1" (string) en 1 (number) sans erreur
  page: z.coerce.number().nullish().default(1),
  limit: z.coerce.number().nullish().default(10),
  search: z.string().nullish().transform(val => val ?? ""), // Force le null en ""
  user_id: z.string().nullish(),
});

export type Note = z.infer<typeof NoteSchema>;
export type NoteUpdate = z.infer<typeof NoteUpdateSchema>;
export type Tag = z.infer<typeof TagSchema>;
export type TagUpdate = z.infer<typeof TagUpdateSchema>;
export type PaginationParams = z.infer<typeof PaginationSchema>;