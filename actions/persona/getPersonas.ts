//

/*

path: "actions/persona/getPersonas.ts",
    displayOrder: 10,
    role: "Récupérer la liste des personas (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth()",
      "Appeler queries.getPersonasByProject(projectId)",
      "Mapper les résultats via personaMapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne Persona[].",
    useby: [
      "app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/personas/page.tsx",
      "stores/personaStore.ts",
    ],
    props: ["projectId: string"],
    imports: ["auth", "getPersonasByProject (queries)", "personaMapper"],
    exports: ["getPersonas"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",

*/
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { getPersonasByProject } from "@/features/persona/data/queries";
import { personaMapper } from "@/features/persona/persona.mapper";
import type { Persona } from "@/features/persona/persona.types";

/**
 * Server Action : Récupère la liste des personas d'un projet.
 * Vérifie l'authentification, interroge la base de données,
 * et mappe les résultats en DTO.
 *
 * @param projectId - Identifiant du projet parent
 * @returns Promise<Persona[]> - Liste des personas (ou tableau vide si non authentifié)
 */
export async function getPersonas(projectId: string): Promise<Persona[]> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return []; // Retourne un tableau vide si non authentifié
  }

  // 2. Récupérer les données via la couche queries
  const personas = await getPersonasByProject(projectId);

  // 3. Mapper les résultats en DTO
  return personas.map(personaMapper.toDto);
}
