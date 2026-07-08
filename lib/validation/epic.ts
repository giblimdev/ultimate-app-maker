// lib/validation/epic.ts

import { z } from "zod";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const slugSchema = z
  .string()
  .min(2, "Le slug doit contenir au moins 2 caractères")
  .max(60, "Le slug ne peut pas dépasser 60 caractères")
  .regex(
    SLUG_REGEX,
    "Le slug ne peut contenir que des minuscules, chiffres et tirets simples",
  );

export const EpicStatusEnum = z.enum([
  "DRAFT",
  "IN_PROGRESS",
  "COMPLETED",
  "ARCHIVED",
]);

export const CreateEpicSchema = z.object({
  name: z
    .string()
    .min(1, "Le nom est requis")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  slug: slugSchema,
  description: z
    .string()
    .max(500, "La description ne peut pas dépasser 500 caractères")
    .optional()
    .or(z.literal("")),
  status: EpicStatusEnum, // obligatoire, valeur par défaut dans useForm
  isActive: z.boolean(), // obligatoire, valeur par défaut dans useForm
});

export type CreateEpicInput = z.infer<typeof CreateEpicSchema>;

export const UpdateEpicSchema = CreateEpicSchema.partial();
export type UpdateEpicInput = z.infer<typeof UpdateEpicSchema>;
