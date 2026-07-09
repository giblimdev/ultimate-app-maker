//

/*
 path: "features/user-story/user-story.mapper.ts",
    displayOrder: 21,
    role: "Transformation de données",
    responsibilities: [
      "toDto(prismaUserStory): UserStory",
      "toForm(userStory): UserStoryFormValues",
      "fromForm(values, projectId, creatorId, epicId?): input Prisma",
    ],
    fonctionnement: "Fonctions de mapping pures.",
    useby: [
      "actions/user-story/getUserStories.ts",
      "actions/user-story/createUserStory.ts",
      "features/user-story/components/UserStoryDialog.tsx",
    ],
    props: ["Aucune"],
    imports: [
      "UserStory (type Prisma)",
      "UserStory, UserStoryFormValues (DTO types)",
    ],
    exports: ["userStoryMapper"],
    sideEffects: [],
    status: "to-dev",
    type: "mapper",
*/
import type { UserStory as PrismaUserStory } from "@/lib/generated/prisma/client";
import type { UserStory, UserStoryFormValues } from "./user-story.types";
import { slugify } from "@/lib/utils/slugify";

/**
 * Mappeur pure pour les données de user story.
 * Assure la transformation entre :
 * - Prisma (modèle base de données)
 * - DTO métier (UserStory)
 * - Valeurs de formulaire (UserStoryFormValues)
 */
export const userStoryMapper = {
  /**
   * Transforme un objet Prisma UserStory en DTO UserStory.
   * @param prisma - La user story telle que retournée par Prisma
   * @returns Le DTO UserStory (avec dates en Date)
   */
  toDto(prisma: PrismaUserStory): UserStory {
    return {
      id: prisma.id,
      name: prisma.name,
      displayOrder: prisma.displayOrder,
      description: prisma.description ?? undefined,
      slug: prisma.slug,
      projectId: prisma.projectId,
      creatorId: prisma.creatorId,
      isActive: prisma.isActive,
      createdAt: prisma.createdAt,
      updatedAt: prisma.updatedAt,
    };
  },

  /**
   * Transforme un DTO UserStory en valeurs de formulaire (pour l'édition).
   * @param userStory - Le DTO UserStory
   * @returns Les valeurs du formulaire
   */
  toForm(userStory: UserStory): UserStoryFormValues {
    return {
      name: userStory.name,
      slug: userStory.slug,
      description: userStory.description,
      isActive: userStory.isActive,
    };
  },

  /**
   * Transforme les valeurs du formulaire en objet d'entrée Prisma pour la création.
   * Génère le slug à partir du nom si non fourni.
   * @param values - Les valeurs du formulaire
   * @param projectId - ID du projet parent
   * @param creatorId - ID de l'utilisateur créateur
   * @returns L'objet d'entrée compatible avec Prisma.UserStoryCreateInput
   */
  fromForm(values: UserStoryFormValues, projectId: string, creatorId: string) {
    const slug = values.slug || slugify(values.name);

    return {
      name: values.name,
      slug,
      description: values.description,
      isActive: values.isActive ?? true,
      projectId,
      creatorId,
      // displayOrder sera calculé dans la mutation (max + 1)
    };
  },
};
