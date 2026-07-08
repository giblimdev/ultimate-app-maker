//

/*
  path: "actions/persona/createPersona.ts",
    displayOrder: 11,
    role: "Créer un persona",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec CreatePersonaSchema (safeParse)",
      "Appeler mutations.createPersona avec projectId et creatorId (session.user.id)",
      "Mapper le résultat via personaMapper.toDto",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/personas`)",
    ],
    fonctionnement:
      "Server Action. Reçoit projectId, teamId, workspaceId et data (unknown).",
    useby: ["features/persona/components/PersonaDialog.tsx (mode='create')"],
    props: [
      "projectId: string",
      "teamId: string",
      "workspaceId: string",
      "data: unknown",
    ],
    imports: [
      "auth",
      "CreatePersonaSchema",
      "createPersona (mutation)",
      "personaMapper",
      "revalidatePath",
    ],
    exports: ["createPersonaAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Les IDs supplémentaires (teamId, workspaceId) servent pour revalidatePath.",
    type: "action",
    */
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { CreatePersonaSchema } from "@/lib/validation/persona";
import { createPersona } from "@/features/persona/data/mutations";
import { personaMapper } from "@/features/persona/persona.mapper";
import { revalidatePath } from "next/cache";
import type { Persona } from "@/features/persona/persona.types";

interface CreatePersonaActionProps {
  projectId: string;
  teamId: string;
  workspaceId: string;
  data: unknown;
}

interface CreatePersonaActionResult {
  success: boolean;
  data?: Persona;
  error?: string;
}

/**
 * Server Action : Crée un nouveau persona dans un projet.
 * Vérifie l'authentification, valide les données, appelle la mutation,
 * revalide le cache et retourne le résultat.
 *
 * @param projectId - Identifiant du projet parent
 * @param teamId - Identifiant de l'équipe (pour revalidation)
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @param data - Données du formulaire (non typées, seront validées par Zod)
 * @returns Promise<CreatePersonaActionResult>
 */
export async function createPersonaAction({
  projectId,
  teamId,
  workspaceId,
  data,
}: CreatePersonaActionProps): Promise<CreatePersonaActionResult> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Valider les données avec Zod
  const parsed = CreatePersonaSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  // 3. Appeler la mutation
  try {
    const persona = await createPersona(
      parsed.data,
      projectId,
      session.user.id,
    );

    // 4. Revalider le chemin complet pour mettre à jour le cache
    revalidatePath(
      `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/personas`,
    );

    // 5. Retourner le résultat mappé
    return { success: true, data: personaMapper.toDto(persona) };
  } catch (error) {
    // Gérer les erreurs métier (ex: contrainte d'unicité, projet inexistant)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
