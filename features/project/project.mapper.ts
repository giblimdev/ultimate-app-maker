//

/*

path: "features/project/project.mapper.ts",
    displayOrder: 18,
    role: "Transformation de données",
    responsibilities: [
      "toDto(prismaProject): Project — Prisma -> DTO",
      "toForm(project): ProjectFormValues — Project -> valeurs du formulaire",
      "fromForm(values, teamId, creatorId): ProjectFormValues -> input Prisma",
    ],
    fonctionnement: "Fonctions de mapping pures.",
    useby: [
      "actions/project/getProjects.ts",
      "actions/project/createProject.ts",
      "features/project/components/ProjectDialog.tsx",
    ],
    props: ["Aucune"],
    imports: ["Project (type Prisma)", "Project, ProjectFormValues (DTO types)"],
    exports: ["projectMapper"],
    sideEffects: [],
    status: "to-dev",
    note: "fromForm doit générer le slug via slugify.",
    type: "mapper",
    */
// features/project/project.mapper.ts

// features/project/project.mapper.ts

import type { Project as PrismaProject } from "@/lib/generated/prisma/client";
import type {
  Project,
  ProjectFormValues,
  ProjectStatus,
} from "./project.types";
import { slugify } from "@/lib/utils/slugify";

/**
 * Mappeur pure pour les données de projet.
 * Assure la transformation entre :
 * - Prisma (modèle base de données)
 * - DTO métier (Project)
 * - Valeurs de formulaire (ProjectFormValues)
 */
export const projectMapper = {
  /**
   * Transforme un objet Prisma Project en DTO Project.
   * @param prismaProject - Le projet tel que retourné par Prisma
   * @returns Le DTO Project (avec dates en Date)
   */
  toDto(prismaProject: PrismaProject): Project {
    return {
      id: prismaProject.id,
      name: prismaProject.name,
      displayOrder: prismaProject.displayOrder,
      description: prismaProject.description ?? undefined,
      slug: prismaProject.slug,
      status: prismaProject.status as ProjectStatus, // ✅ cast explicite vers le type union
      teamId: prismaProject.teamId,
      creatorId: prismaProject.creatorId,
      isActive: prismaProject.isActive,
      createdAt: prismaProject.createdAt,
      updatedAt: prismaProject.updatedAt,
    };
  },

  /**
   * Transforme un DTO Project en valeurs de formulaire (pour l'édition).
   * Seuls les champs modifiables sont conservés.
   * @param project - Le DTO Project
   * @returns Les valeurs du formulaire
   */
  toForm(project: Project): ProjectFormValues {
    return {
      name: project.name,
      description: project.description,
      slug: project.slug,
      status: project.status,
      isActive: project.isActive,
    };
  },

  /**
   * Transforme les valeurs du formulaire en objet d'entrée Prisma pour la création.
   * Génère le slug à partir du nom si non fourni.
   * @param values - Les valeurs du formulaire
   * @param teamId - ID de l'équipe parente
   * @param creatorId - ID de l'utilisateur créateur
   * @returns L'objet d'entrée compatible avec Prisma.ProjectCreateInput
   */
  fromForm(values: ProjectFormValues, teamId: string, creatorId: string) {
    const slug = values.slug || slugify(values.name);

    return {
      name: values.name,
      slug,
      description: values.description,
      status: values.status,
      isActive: values.isActive,
      teamId,
      creatorId,
      // displayOrder sera calculé dans la mutation (max + 1)
    };
  },
};
