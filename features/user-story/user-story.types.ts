//

/*
path: "features/user-story/user-story.types.ts",
    displayOrder: 19,
    role: "Typage métier",
    responsibilities: [
      "UserStory (DTO)",
      "UserStoryFormValues",
      "UserStoryFilters",
    ],
    fonctionnement: "Interfaces TypeScript pures.",
    useby: [
      "features/user-story/*",
      "stores/userStoryStore.ts",
      "actions/user-story/*",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["UserStory", "UserStoryFormValues", "UserStoryFilters"],
    sideEffects: [],
    status: "to-dev",
    type: "types",

 */
/**
 * DTO (Data Transfer Object) pour une User Story.
 * Correspond au modèle Prisma, avec les dates en Date.
 */
export interface UserStory {
  id: string;
  name: string;
  displayOrder: number;
  description?: string;
  slug: string;
  projectId: string;
  creatorId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Valeurs du formulaire de création / modification d'une user story.
 * Les champs obligatoires sont ceux requis par le schéma Zod.
 */
export interface UserStoryFormValues {
  name: string;
  slug: string;
  description?: string;
  isActive?: boolean;
}

/**
 * Filtres de recherche / affichage pour les user stories.
 */
export interface UserStoryFilters {
  search?: string;
  isActive?: boolean;
}
