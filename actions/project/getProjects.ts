//

/*
 path: "actions/project/getProjects.ts",
    displayOrder: 10,
    role: "Récupérer la liste des projets (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth()",
      "Appeler queries.getProjectsByTeam(teamId)",
      "Mapper les résultats via projectMapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne Project[].",
    useby: ["app/workspaces/[workspaceId]/teams/[teamId]/projects/page.tsx", "stores/projectStore.ts"],
    props: ["teamId: string"],
    imports: ["auth", "getProjectsByTeam (queries)", "projectMapper"],
    exports: ["getProjects"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",

*/
// actions/project/getProjects.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { getProjectsByTeam } from "@/features/project/data/queries";
import { projectMapper } from "@/features/project/project.mapper";
import type { Project } from "@/features/project/project.types";

/**
 * Server Action : Récupère la liste des projets d'une équipe donnée.
 * Vérifie l'authentification de l'utilisateur avant d'accéder aux données.
 *
 * @param teamId - Identifiant de l'équipe
 * @returns Promise<Project[]> - Liste des projets (DTO métier)
 */
export async function getProjects(teamId: string): Promise<Project[]> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  // 2. Récupérer les données brutes depuis la base
  const rawProjects = await getProjectsByTeam(teamId);

  // 3. Mapper vers le DTO métier
  const projects = rawProjects.map(projectMapper.toDto);

  // 4. Retourner le résultat
  return projects;
}
