//

/*


*/

// features/task/task.types.ts
import type { TaskStatus, Priority } from "@/lib/generated/prisma/client";

/**
 * DTO (Data Transfer Object) d'une tâche utilisé côté UI.
 * Sans dépendance directe à Prisma, pour découpler le domaine métier.
 */
export interface Task {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  status: TaskStatus;
  priority: Priority;
  userStoryId: string;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
  creatorId: string;
  /** Assignations de la tâche (optionnel) */
  assignments?: TaskAssignmentDTO[];
}

/**
 * Structure d'une assignation dans le DTO.
 * Se limite aux informations nécessaires à l'affichage.
 */
export interface TaskAssignmentDTO {
  userId: string;
  // On peut ajouter d'autres champs si le modèle évolue (ex: rôle)
}

/**
 * Valeurs saisies dans le formulaire de création / édition.
 * Les champs obligatoires sont ceux requis pour créer une tâche.
 */
export type TaskFormValues = {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  userStoryId: string;
  slug?: string; // optionnel car peut être généré automatiquement
  assignedUserIds: string[]; // liste des identifiants des utilisateurs assignés
};

/**
 * Filtres utilisés pour les requêtes de récupération.
 */
export type TaskFilters = {
  search?: string; // recherche textuelle (titre, description)
  status?: TaskStatus;
  userStoryId?: string;
};

/**
 * Type pour les données nécessaires à la création d'une tâche (input Prisma).
 * Utilisé dans les mutations.
 */
export type CreateTaskInput = {
  title: string;
  description?: string;
  slug: string;
  status: TaskStatus;
  priority: Priority;
  userStoryId: string;
  creatorId: string;
  displayOrder: number;
  assignedUserIds: string[];
};

/**
 * Type pour la mise à jour partielle d'une tâche.
 */
export type UpdateTaskInput = Partial<CreateTaskInput> & {
  id: string; // l'identifiant est obligatoire pour savoir quelle tâche modifier
};
