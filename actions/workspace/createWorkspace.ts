//

/*
path: "actions/workspace/createWorkspace.ts",
    displayOrder: 11,
    role: "Créer un workspace",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider les données avec CreateWorkspaceSchema (Zod)",
      "Appeler mutations.createWorkspace",
      "revalidatePath('/workspaces')",
    ],
    fonctionnement:
      "Server Action. Reçoit un objet WorkspaceFormValues déjà validé côté form (RHF+Zod), revalide côté serveur avec le même schéma. Retourne { success: boolean; data?: Workspace; error?: string }.",
    useby: [
      "features/workspace/components/WorkspaceDialog.tsx (mode='create')",
    ],
    props: ["data: WorkspaceFormValues"],
    imports: [
      "auth",
      "CreateWorkspaceSchema",
      "createWorkspace (mutation)",
      "revalidatePath",
    ],
    sideEffects: [],
    status: "a_creer",
    note: "Format de retour { success, data?, error? } à confirmer/uniformiser sur les 4 actions du module.",
    type: "action",
*/
// actions/workspace/createWorkspace.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { CreateWorkspaceSchema } from "@/lib/validation/workspace";
import { createWorkspace } from "@/features/workspace/data/mutations";
import { workspaceMapper } from "@/features/workspace/workspace.mapper";
import { revalidatePath } from "next/cache";
import type { Workspace } from "@/features/workspace/workspace.types";

export async function createWorkspaceAction(
  data: unknown,
): Promise<{ success: boolean; data?: Workspace; error?: string }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return { success: false, error: "Non authentifié" };
  }

  const parsed = CreateWorkspaceSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  try {
    const prismaData = workspaceMapper.toCreate(parsed.data);
    const created = await createWorkspace(prismaData, session.user.id);
    const dto = workspaceMapper.toDto(created);
    revalidatePath("/workspaces");
    return { success: true, data: dto };
  } catch (error) {
    console.error("Erreur createWorkspace:", error);
    return { success: false, error: "Erreur lors de la création" };
  }
}
