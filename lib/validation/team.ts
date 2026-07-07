//

/*

path: "lib/validation/team.ts",
    displayOrder: 17,
    role: "Schémas Zod",
    responsibilities: [
      "CreateTeamSchema : name (min1), slug (regex), description optionnel, logo, color, icon, parentId optionnel, isActive (default true)",
      "UpdateTeamSchema : CreateTeamSchema.partial()",
    ],
    fonctionnement: "Exporte les schémas.",
    useby: [
      "features/team/components/TeamForm.tsx",
      "actions/team/createTeam.ts",
      "actions/team/updateTeam.ts",
    ],
    props: ["Aucune"],
    imports: [
      "z (zod) (existant, ≥3.10 pour compat @hookform/resolvers v4 — cf. fix workspace)",
    ],
    exports: ["CreateTeamSchema", "UpdateTeamSchema"],
    sideEffects: [],
    status: "to-dev",
    note: "Réutilise le même correctif Zod v4 déjà validé sur le module workspace.",
    type: "validation",
*/
// lib/validation/team.ts

import { z } from "zod";

// Regex pour les slugs (minuscules, chiffres, tirets simples)
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Schéma du slug (réutilisable)
export const slugSchema = z
  .string()
  .min(2, "Le slug doit contenir au moins 2 caractères")
  .max(60, "Le slug ne peut pas dépasser 60 caractères")
  .regex(
    SLUG_REGEX,
    "Le slug ne peut contenir que des minuscules, chiffres et tirets simples",
  );

// Schéma complet de l'entité Team (pour l'ensemble des champs, y compris ceux générés)
export const TeamSchema = z.object({
  id: z.string().cuid(),
  name: z.string(),
  slug: z.string(),
  description: z.string().nullable().optional(),
  logo: z.string().nullable().optional(),
  color: z.string().nullable().optional(),
  icon: z.string().nullable().optional(),
  parentId: z.string().cuid().nullable().optional(),
  displayOrder: z.number().int().default(0),
  workspaceId: z.string().cuid(),
  creatorId: z.string().cuid(),
  isActive: z.boolean().default(true),
  isSystem: z.boolean().default(false),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

// Schéma pour la création d'une équipe (champs modifiables par l'utilisateur)
export const CreateTeamSchema = z.object({
  name: z
    .string()
    .min(1, "Le nom est requis")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  description: z
    .string()
    .max(500, "La description ne peut pas dépasser 500 caractères")
    .optional()
    .or(z.literal("")),
  logo: z
    .string()
    .url("Le logo doit être une URL valide")
    .optional()
    .or(z.literal("")),
  color: z
    .string()
    .regex(
      /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
      "Couleur invalide (format hex, ex: #FF0000)",
    )
    .optional()
    .or(z.literal("")),
  icon: z
    .string()
    .max(50, "Le nom de l'icône ne peut pas dépasser 50 caractères")
    .optional()
    .or(z.literal("")),
  parentId: z.string().cuid("ID parent invalide").optional().nullable(),
  isActive: z.boolean(),
});

// Type inféré pour le schéma de création
export type CreateTeamSchemaType = z.infer<typeof CreateTeamSchema>;

// Schéma pour la mise à jour (tous les champs optionnels)
export const UpdateTeamSchema = CreateTeamSchema.partial();
export type UpdateTeamSchemaType = z.infer<typeof UpdateTeamSchema>;

// Schéma pour la réorganisation des équipes
export const ReorderTeamsSchema = z.object({
  orderedIds: z
    .array(z.string().cuid("ID d'équipe invalide"))
    .min(1, "La liste des IDs ne peut pas être vide"),
});
