//

/*
model Task {
  id           String     @id @default(cuid())
  title        String
  displayOrder Int        @default(0)
  description  String?
  slug         String
  status       TaskStatus @default(TODO)
  priority     Priority   @default(MEDIUM)
  creatorId    String
  userStoryId  String
  isActive     Boolean    @default(true)
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt

  creator     User             @relation(fields: [creatorId], references: [id])
  userStory   UserStory        @relation(fields: [userStoryId], references: [id], onDelete: Cascade)
  assignments TaskAssignment[]

  @@unique([userStoryId, slug])
  @@index([userStoryId])
  @@index([status])
  @@index([priority])
}
  
*/

/*
path: "features/task/task.mapper.ts",
    displayOrder: 18,
    role: "Transformation de données pour les tâches",
    responsibilities: [
      "toDto(prismaTask): Task — Prisma -> UI",
      "toForm(task): TaskFormValues — Task -> valeurs par défaut du formulaire",
      "fromForm(values): CreateTaskInput — formulaire -> input Prisma (incluant les assignations)",
    ],
    fonctionnement: "Fonctions de mapping pures.",
    useby: ["actions/task/getTasks.ts", "components/task/TaskDialog.tsx"],
    props: ["Aucune"],
    imports: ["Task (prisma type)", "Task, TaskFormValues (DTO types)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "validation", 

*/
// features/task/task.mapper.ts
import type {
  Task as PrismaTask,
  TaskAssignment as PrismaTaskAssignment,
} from "@/lib/generated/prisma/client";
import type {
  Task as TaskDTO,
  TaskFormValues,
  CreateTaskInput,
} from "./task.types";
import { slugify } from "@/lib/utils/slugify";

/**
 * Transforme une tâche Prisma en DTO métier (pour l'UI).
 */
export function toDto(
  prismaTask: PrismaTask & { assignments?: PrismaTaskAssignment[] },
): TaskDTO {
  return {
    id: prismaTask.id,
    title: prismaTask.title,
    slug: prismaTask.slug,
    description: prismaTask.description ?? null,
    status: prismaTask.status,
    priority: prismaTask.priority,
    userStoryId: prismaTask.userStoryId,
    displayOrder: prismaTask.displayOrder,
    createdAt: prismaTask.createdAt,
    updatedAt: prismaTask.updatedAt,
    creatorId: prismaTask.creatorId,
    // Correction : le champ Prisma est teamMemberId, non userId
    assignments:
      prismaTask.assignments?.map((a) => ({ userId: a.teamMemberId })) ?? [],
  };
}

/**
 * Convertit un DTO Task en valeurs initiales pour le formulaire.
 */
export function toForm(task: TaskDTO): TaskFormValues {
  return {
    title: task.title,
    description: task.description ?? "",
    status: task.status,
    priority: task.priority,
    userStoryId: task.userStoryId,
    slug: task.slug,
    assignedUserIds: task.assignments?.map((a) => a.userId) ?? [],
  };
}

/**
 * Transforme les données du formulaire en structure pour la création (Prisma).
 */
export function fromForm(
  values: TaskFormValues,
  creatorId: string,
  nextDisplayOrder: number,
): CreateTaskInput {
  const slug = values.slug?.trim() || slugify(values.title);
  return {
    title: values.title,
    description: values.description || "",
    slug,
    status: values.status,
    priority: values.priority,
    userStoryId: values.userStoryId,
    creatorId,
    displayOrder: nextDisplayOrder,
    assignedUserIds: values.assignedUserIds, // sera utilisé par la mutation pour créer les assignations avec teamMemberId
  };
}
