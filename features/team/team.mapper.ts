//

/*
path: "features/team/team.mapper.ts",
    displayOrder: 18,
    role: "Transformation de données",
    responsibilities: [
      "toDto(prismaTeam): Team — Prisma -> DTO",
      "toForm(team): TeamFormValues — Team -> valeurs du formulaire (mode edit)",
      "fromForm(values, workspaceId, creatorId): TeamFormValues -> input Prisma (mode create/update)",
    ],
    fonctionnement: "Fonctions de mapping pures, sans accès base ni réseau.",
    useby: [
      "actions/team/getTeams.ts",
      "actions/team/createTeam.ts",
      "features/team/components/TeamDialog.tsx",
    ],
    props: ["Aucune"],
    imports: ["Team (type Prisma)", "Team, TeamFormValues (DTO types)"],
    exports: ["teamMapper"],
    sideEffects: [],
    status: "to-dev",
    note: "fromForm n'était pas explicitement câblé dans createTeam.ts/updateTeam.ts : assure-toi de l'appeler avant createTeam/updateTeam si les formes DTO et Prisma divergent (ex: champs calculés).",
    type: "mapper",
  },

  */
// features/team/team.mapper.ts

// features/team/team.mapper.ts

import type { Team as PrismaTeam } from "@/lib/generated/prisma/client";
import type { Team, TeamFormValues } from "./team.types";
import { slugify } from "@/lib/utils/slugify";

export const teamMapper = {
  /**
   * Prisma -> DTO complet
   */
  toDto(prismaTeam: PrismaTeam): Team {
    return {
      id: prismaTeam.id,
      name: prismaTeam.name,
      slug: prismaTeam.slug,
      description: prismaTeam.description ?? undefined,
      logo: prismaTeam.logo ?? undefined,
      color: prismaTeam.color ?? undefined,
      icon: prismaTeam.icon ?? undefined,
      parentId: prismaTeam.parentId ?? undefined,
      displayOrder: prismaTeam.displayOrder,
      workspaceId: prismaTeam.workspaceId,
      creatorId: prismaTeam.creatorId,
      isActive: prismaTeam.isActive,
      isSystem: prismaTeam.isSystem,
      createdAt: prismaTeam.createdAt,
      updatedAt: prismaTeam.updatedAt,
      // membersCount est à calculer ailleurs (via relation)
    };
  },

  /**
   * Team -> TeamFormValues (pour édition)
   */
  toForm(team: Team): TeamFormValues {
    return {
      name: team.name,
      description: team.description,
      logo: team.logo,
      color: team.color,
      icon: team.icon,
      parentId: team.parentId,
      isActive: team.isActive,
    };
  },

  /**
   * Form -> Prisma Create Input (pour création)
   * Requiert workspaceId et creatorId obligatoires.
   */
  fromForm(values: TeamFormValues, workspaceId: string, creatorId: string) {
    const slug = slugify(values.name);

    return {
      name: values.name,
      slug,
      description: values.description,
      logo: values.logo,
      color: values.color,
      icon: values.icon,
      parentId: values.parentId,
      displayOrder: 0, // ou géré séparément
      workspaceId,
      creatorId,
      isActive: values.isActive ?? true,
      // isSystem est false par défaut (défini dans Prisma)
    };
  },
};
