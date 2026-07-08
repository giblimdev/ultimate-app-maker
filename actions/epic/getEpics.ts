// actions/epic/getEpics.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { getEpicsByProject } from "@/features/epic/data/queries";
import { epicMapper } from "@/features/epic/epic.mapper";
import type { Epic } from "@/features/epic/epic.types";

/**
 * Server Action : Récupère la liste des epics d'un projet donné.
 * Vérifie l'authentification de l'utilisateur avant d'accéder aux données.
 *
 * @param projectId - Identifiant du projet
 * @returns Promise<Epic[]> - Liste des epics (DTO métier)
 */
export async function getEpics(projectId: string): Promise<Epic[]> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  // 2. Récupérer les données brutes depuis la base
  const rawEpics = await getEpicsByProject(projectId);

  // 3. Mapper vers le DTO métier
  const epics = rawEpics.map(epicMapper.toDto);

  // 4. Retourner le résultat
  return epics;
}
