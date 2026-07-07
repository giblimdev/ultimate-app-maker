//@/actions/workspace/getWorkspaces.tsx

/*
path: "actions/workspace/getWorkspaces.ts",
    displayOrder: 10,
    role: "Récupérer la liste (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth()",
      "Appeler queries.getWorkspacesByUser(session.user.id)",
      "Mapper les résultats Prisma en DTO via workspace.mapper.toDto",
    ],
    fonctionnement:
      "Server Action. Retourne Workspace[] (DTO) de l'utilisateur connecté, ou throw/redirect si non authentifié.",
    useby: ["app/workspaces/page.tsx", "stores/workspaceStore.ts (refresh)"],
    props: ["Aucune"],
    imports: [
      "auth",
      "getWorkspacesByUser (queries)",
      "workspace.mapper (toDto)",
    ],
    sideEffects: [],
    status: "a_creer",
    type: "action",

*/
// actions/workspace/getWorkspaces.ts

// actions/workspace/getWorkspaces.ts

"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { getWorkspacesByUser } from "@/features/workspace/data/queries";
import { workspaceMapper } from "@/features/workspace/workspace.mapper";
import type { Workspace } from "@/features/workspace/workspace.types";

/**
 * Server Action : Récupère la liste des workspaces de l'utilisateur connecté.
 * @returns {Promise<Workspace[]>} Liste des workspaces (DTO)
 * @throws {Error} Si non authentifié
 */
export async function getWorkspaces(): Promise<Workspace[]> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    throw new Error("Non authentifié");
  }

  try {
    const prismaWorkspaces = await getWorkspacesByUser(session.user.id);
    return prismaWorkspaces.map((w) => workspaceMapper.toDto(w));
  } catch (error) {
    console.error("Erreur getWorkspaces:", error);
    throw new Error("Impossible de récupérer les workspaces");
  }
}
