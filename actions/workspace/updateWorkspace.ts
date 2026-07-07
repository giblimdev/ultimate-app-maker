// actions/workspace/updateWorkspace.ts
"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { UpdateWorkspaceSchema } from "@/lib/validation/workspace";
import { workspaceMapper } from "@/features/workspace/workspace.mapper";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import type { Workspace } from "@/features/workspace/workspace.types";

export async function updateWorkspaceAction(
  id: string,
  data: unknown,
): Promise<{ success: boolean; data?: Workspace; error?: string }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return { success: false, error: "Non authentifié" };
  }

  const parsed = UpdateWorkspaceSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Données invalides",
    };
  }

  try {
    // Construire un objet avec les champs définis uniquement
    const cleanData: Record<string, any> = {};
    const formData = parsed.data; // Partial<WorkspaceFormValues>
    if (formData.name !== undefined) cleanData.name = formData.name;
    if (formData.slug !== undefined) cleanData.slug = formData.slug;
    if (formData.description !== undefined)
      cleanData.description = formData.description;
    if (formData.logo !== undefined) cleanData.logo = formData.logo;
    if (formData.isActive !== undefined) cleanData.isActive = formData.isActive;

    // Mise à jour directe
    const updated = await prisma.workspace.update({
      where: { id, userId: session.user.id },
      data: cleanData,
    });

    const dto = workspaceMapper.toDto(updated);
    revalidatePath("/workspaces");
    return { success: true, data: dto };
  } catch (error) {
    console.error("Erreur updateWorkspace:", error);
    return {
      success: false,
      error: "Erreur lors de la mise à jour du workspace",
    };
  }
}
