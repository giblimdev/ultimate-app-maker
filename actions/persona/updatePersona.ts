//

/*

 path: "actions/persona/updatePersona.ts",
    displayOrder: 12,
    role: "Modifier un persona",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec UpdatePersonaSchema",
      "Appeler mutations.updatePersona",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/personas`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/persona/components/PersonaDialog.tsx (mode='edit')"],
    props: [
      "id: string",
      "projectId: string",
      "teamId: string",
      "workspaceId: string",
      "data: unknown",
    ],
    imports: [
      "auth",
      "UpdatePersonaSchema",
      "updatePersona (mutation)",
      "revalidatePath",
    ],
    exports: ["updatePersonaAction"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
    */
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { UpdatePersonaSchema } from "@/lib/validation/persona";
import { updatePersona } from "@/features/persona/data/mutations";
import { revalidatePath } from "next/cache";
import type { Persona } from "@/features/persona/persona.types";

interface UpdatePersonaActionProps {
  id: string;
  projectId: string;
  teamId: string;
  workspaceId: string;
  data: unknown;
}

interface UpdatePersonaActionResult {
  success: boolean;
  data?: Persona;
  error?: string;
}

/**
 * Server Action : Met à jour un persona existant.
 * Vérifie l'authentification, valide les données, appelle la mutation,
 * revalide le cache et retourne le résultat.
 *
 * @param id - Identifiant du persona à modifier
 * @param projectId - Identifiant du projet parent
 * @param teamId - Identifiant de l'équipe (pour revalidation)
 * @param workspaceId - Identifiant du workspace (pour revalidation)
 * @param data - Données du formulaire (partielles, non typées)
 * @returns Promise<UpdatePersonaActionResult>
 */
export async function updatePersonaAction({
  id,
  projectId,
  teamId,
  workspaceId,
  data,
}: UpdatePersonaActionProps): Promise<UpdatePersonaActionResult> {
  // 1. Vérifier l'authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return { success: false, error: "Non authentifié" };
  }

  // 2. Valider les données avec Zod (schéma partiel)
  const parsed = UpdatePersonaSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  // 3. Appeler la mutation
  try {
    const updatedPersona = await updatePersona(id, projectId, parsed.data);

    // 4. Revalider le chemin complet pour mettre à jour le cache
    revalidatePath(
      `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/personas`,
    );

    // 5. Retourner le résultat
    // Note : on pourrait mapper le résultat si besoin, mais updatePersona retourne déjà un PrismaPersona
    // On utilise personaMapper.toDto pour rester cohérent
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Une erreur est survenue",
    };
  }
}
