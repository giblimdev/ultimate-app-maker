//

/*
 path: "lib/validation/project.ts",
    displayOrder: 17,
    role: "Schémas Zod",
    responsibilities: [
      "CreateProjectSchema : name (min1), slug (regex), description optionnel, status (enum), isActive (default true)",
      "UpdateProjectSchema : CreateProjectSchema.partial()",
    ],
    fonctionnement: "Exporte les schémas.",
    useby: [
      "features/project/components/ProjectForm.tsx",
      "actions/project/createProject.ts",
      "actions/project/updateProject.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)"],
    exports: ["CreateProjectSchema", "UpdateProjectSchema"],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug doit correspondre à une regex similaire aux autres modules.",
    type: "validation",
*/

/*
model Project {
  id           String        @id @default(cuid())
  name         String
  displayOrder Int           @default(0)
  description  String?
  slug         String
  status       ProjectStatus @default(DRAFT)
  teamId       String
  creatorId    String
  isActive     Boolean       @default(true)
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt

  team        Team        @relation(fields: [teamId], references: [id], onDelete: Cascade)
  creator     User        @relation(fields: [creatorId], references: [id])
  schemas     Schema[]
  epics       Epic[]
  personas    Persona[]
  userStories UserStory[]
  features    Feature[]
  artefacts   Artefact[]
  sprints     Sprint[]

  @@unique([teamId, slug])
  @@index([teamId])
  @@index([status])
}

*/

// lib/validation/project.ts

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

export const ProjectStatusEnum = z.enum([
  "DRAFT",
  "IN_PROGRESS",
  "COMPLETED",
  "ARCHIVED",
]);

export const CreateProjectSchema = z.object({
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
  status: ProjectStatusEnum,
  isActive: z.boolean(),
});

export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;

export const UpdateProjectSchema = CreateProjectSchema.partial();
export type UpdateProjectInput = z.infer<typeof UpdateProjectSchema>;
/*
model Project {
  id           String        @id @default(cuid())
  name         String
  displayOrder Int           @default(0)
  description  String?
  slug         String
  status       ProjectStatus @default(DRAFT)
  teamId       String
  creatorId    String
  isActive     Boolean       @default(true)
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt

  team        Team        @relation(fields: [teamId], references: [id], onDelete: Cascade)
  creator     User        @relation(fields: [creatorId], references: [id])
  schemas     Schema[]
  epics       Epic[]
  personas    Persona[]
  userStories UserStory[]
  features    Feature[]
  artefacts   Artefact[]
  sprints     Sprint[]

  @@unique([teamId, slug])
  @@index([teamId])
  @@index([status])
}
*/
