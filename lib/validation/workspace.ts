//@/lib/validaion/workspace.ts

/*
 path: "lib/validation/workspace.ts",
    displayOrder: 16,
    role: "Schémas Zod",
    responsibilities: [
      "CreateWorkspaceSchema : name (string, min 1), slug (string, regex slug), active (boolean, default true)",
      "UpdateWorkspaceSchema : CreateWorkspaceSchema.partial()",
    ],
    fonctionnement:
      "Exporte les schémas utilisés à la fois côté client (WorkspaceForm + zodResolver) et côté serveur (actions).",
    useby: [
      "features/workspace/components/WorkspaceForm.tsx",
      "actions/workspace/createWorkspace.ts",
      "actions/workspace/updateWorkspace.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)"],
    sideEffects: [],
    status: "existant",
    note: "Génération du slug : automatique depuis `name` (slugify) ou saisi manuellement ? Impacte le schéma (regex + unicité) et le formulaire.",
    type: "validation",

*/
/*
model Workspace {
  id           String   @id @default(cuid())
  name         String
  slug         String   @unique
  displayOrder Int      @default(0)
  description  String?
  logo         String?
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  userId String
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  teams Team[]

  @@index([slug])
  @@index([userId])
  @@map("workspaces")
}



*/

// lib/validation/workspace.ts
//@/lib/validation/workspace.ts

/*
 path: "lib/validation/workspace.ts",
    displayOrder: 16,
    role: "Schémas Zod",
    responsibilities: [
      "CreateWorkspaceSchema : name (string, min 1), slug (string, regex slug), isActive (boolean)",
      "UpdateWorkspaceSchema : CreateWorkspaceSchema.partial()",
      "ReorderWorkspacesSchema : orderedIds (string[], cuid, non vide)",
    ],
    fonctionnement:
      "Exporte les schémas utilisés à la fois côté client (WorkspaceForm + zodResolver) et côté serveur (actions).",
    useby: [
      "components/workSpace/WorkspaceForm.tsx",
      "actions/workspace/createWorkspace.ts",
      "actions/workspace/updateWorkspace.ts",
      "actions/workspace/reorderWorkspaces.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)"],
    sideEffects: [],
    status: "existant",
    note: "isActive sans .default() pour rester compatible avec zodResolver (input/output identiques). La valeur par défaut est gérée côté useForm.",
    type: "validation",
*/
/*
model Workspace {
  id           String   @id @default(cuid())
  name         String
  slug         String   @unique
  displayOrder Int      @default(0)
  description  String?
  logo         String?
  isActive     Boolean
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  userId String
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  teams Team[]

  @@index([slug])
  @@index([userId])
  @@map("workspaces")
}
*/

// lib/validation/workspace.ts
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

export const WorkspaceSchema = z.object({
  name: z.string(),
  slug: z.string(),
  displayOrder: z.number().int(),
  description: z.string().nullable(),
  logo: z.string().nullable(),
  isActive: z.boolean(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  userId: z.string(),
});

export const CreateWorkspaceSchema = z.object({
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
  logo: z.string().url("URL invalide").optional().or(z.literal("")),
  isActive: z.boolean(),
});

export type CreateWorkspaceSchemaType = z.infer<typeof CreateWorkspaceSchema>;

export const UpdateWorkspaceSchema = CreateWorkspaceSchema.partial();
export type UpdateWorkspaceSchemaType = z.infer<typeof UpdateWorkspaceSchema>;

// -------------------- Reorder --------------------

export const ReorderWorkspacesSchema = z.object({
  orderedIds: z
    .array(z.string().cuid("ID de workspace invalide"))
    .min(1, "La liste des IDs ne peut pas être vide"),
});
