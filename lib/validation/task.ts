//

/*

 path: "lib/validation/task.ts",
    displayOrder: 16,
    role: "Schémas Zod pour les tâches",
    responsibilities: [
      "CreateTaskSchema : title, description (optional), status (enum), priority (enum), userStoryId (uuid), slug (regex), assignedUserIds (array)",
      "UpdateTaskSchema : CreateTaskSchema.partial()",
    ],
    fonctionnement: "Exporte les schémas utilisés côté client et serveur.",
    useby: [
      "components/task/TaskForm.tsx",
      "actions/task/createTask.ts",
      "actions/task/updateTask.ts",
    ],
    props: ["Aucune"], 
    imports: ["z (zod)", "TaskStatus, Priority (enums)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug peut être généré automatiquement (slugify) ou saisi. Unicité assurée par @@unique([userStoryId, slug]).",
    type: "validation",
  },
  {
    path: "features/task/task.types.ts",
    displayOrder: 17,
    role: "Typage métier pour les tâches",
    responsibilities: [
      "Task (DTO) : { id, title, slug, description, status, priority, userStoryId, displayOrder, createdAt, updatedAt, creatorId, assignments? }",
      "TaskFormValues : { title, description, status, priority, userStoryId, slug?, assignedUserIds: string[] }",
      "TaskFilters : { search?: string; status?: TaskStatus; userStoryId?: string }",
    ],
    fonctionnement: "Interfaces TypeScript pures, sans dépendance Prisma.",
    useby: [
      "features/task/task.mapper.ts",
      "stores/taskStore.ts",
      "components/task/*",
      "actions/task/*",
    ],
    props: ["Aucune"],
    imports: ["TaskStatus, Priority (enums)"],  
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "validation", 
*/
// lib/validation/task.ts
import { z } from "zod";
import { TaskStatus, Priority } from "@/lib/generated/prisma/client";

const cuidSchema = z.string().min(1, "Identifiant invalide");

export const CreateTaskSchema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  description: z.string().optional(),
  status: z.nativeEnum(TaskStatus, { message: "Statut invalide" }),
  priority: z.nativeEnum(Priority, { message: "Priorité invalide" }),
  userStoryId: cuidSchema,
  slug: z
    .string()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug invalide (uniquement lettres minuscules, chiffres et tirets)",
    )
    .optional(),
  assignedUserIds: z.array(cuidSchema),
});

export const UpdateTaskSchema = CreateTaskSchema.partial();

export type CreateTaskFormData = z.infer<typeof CreateTaskSchema>;
export type UpdateTaskFormData = z.infer<typeof UpdateTaskSchema>;
