//

/*
   path: "features/project/project.types.ts",
    displayOrder: 16,
    role: "Typage métier",
    responsibilities: ["Project (DTO)", "ProjectFormValues", "ProjectFilters"],
    fonctionnement: "Interfaces TypeScript pures.",
    useby: ["features/project/*", "stores/projectStore.ts", "actions/project/*"],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["Project", "ProjectFormValues", "ProjectFilters"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "types",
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
// features/project/project.types.ts

/**
 * Statut d'un projet.
 * Correspond à l'enum Prisma ProjectStatus.
 */
export type ProjectStatus = "DRAFT" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";

/**
 * DTO Project – représentation métier d'un projet.
 * Utilisé dans le store, les composants et les actions.
 */
export interface Project {
  id: string;
  name: string;
  displayOrder: number;
  description?: string;
  slug: string;
  status: ProjectStatus;
  teamId: string;
  creatorId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Valeurs du formulaire de création / édition d'un projet.
 * Seuls les champs modifiables par l'utilisateur sont exposés.
 */
export interface ProjectFormValues {
  name: string;
  description?: string;
  slug: string;
  status: ProjectStatus;
  isActive: boolean;
}

/**
 * Filtres pour la liste des projets.
 * Utilisés dans les requêtes de recherche et de pagination.
 */
export interface ProjectFilters {
  /** Recherche textuelle sur le nom ou la description */
  search?: string;
  /** Filtre par statut */
  status?: ProjectStatus | "all";
  /** Filtre par équipe (si on veut afficher les projets d'une équipe spécifique) */
  teamId?: string;
  /** Pagination : nombre d'éléments par page */
  limit?: number;
  /** Pagination : numéro de la page */
  page?: number;
}
