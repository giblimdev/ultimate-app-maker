// actions/project.ts
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { slugify } from "@/utils/slugify";

// Schéma de validation pour la mise à jour
const projectUpdateSchema = z.object({
  title: z.string().min(1, "Le titre est requis").max(100).optional(),
  slug: z.string().optional(),
  description: z.string().optional().nullable(),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).optional(),
});

export type ProjectUpdateInput = z.infer<typeof projectUpdateSchema>;

// Vérification des droits (propriétaire, admin, manager ou créateur du projet)
async function checkProjectAccess(projectId: string, userId: string) {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: { organization: { include: { members: { where: { userId } } } } },
  });
  if (!project) throw new Error("Projet introuvable");

  const member = project.organization.members[0];
  const isCreator = project.createdById === userId;
  const allowedRoles = ["OWNER", "ADMIN", "MANAGER"];
  const hasRole = member && allowedRoles.includes(member.role);

  if (!hasRole && !isCreator) {
    throw new Error("Vous n’avez pas les droits nécessaires sur ce projet.");
  }
  return project;
}

/**
 * Récupère un projet par son ID (vérifie l’accès)
 */
export async function getProjectById(projectId: string, userId: string) {
  const project = await checkProjectAccess(projectId, userId);
  // Ajoute d’autres relations si besoin
  return await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      organization: { select: { id: true, slug: true, name: true } },
      createdBy: { select: { id: true, name: true, email: true } },
      tasks: { orderBy: { createdAt: "desc" }, take: 10 },
    },
  });
}

/**
 * Met à jour un projet
 */
export async function updateProjectAction(
  projectId: string,
  data: ProjectUpdateInput,
  userId: string,
) {
  const project = await checkProjectAccess(projectId, userId);
  const validated = projectUpdateSchema.parse(data);

  // Gestion du slug : si modifié, vérifier l’unicité dans l’organisation
  let finalSlug = validated.slug?.trim();
  if (finalSlug) {
    finalSlug = slugify(finalSlug);
    const existing = await prisma.project.findFirst({
      where: {
        slug: finalSlug,
        organizationId: project.organizationId,
        NOT: { id: projectId },
      },
    });
    if (existing) {
      throw new Error("Ce slug est déjà utilisé dans cette organisation.");
    }
  } else if (validated.title) {
    // Si le titre change et pas de slug fourni, on regénère un slug à partir du nouveau titre
    const baseSlug = slugify(validated.title);
    let slug = baseSlug;
    let counter = 1;
    while (
      await prisma.project.findFirst({
        where: {
          slug,
          organizationId: project.organizationId,
          NOT: { id: projectId },
        },
      })
    ) {
      slug = `${baseSlug}-${counter++}`;
    }
    finalSlug = slug;
  } else {
    finalSlug = undefined; // garde l’ancien slug
  }

  const updated = await prisma.project.update({
    where: { id: projectId },
    data: {
      title: validated.title,
      slug: finalSlug,
      description: validated.description ?? undefined,
      status: validated.status,
    },
  });

  revalidatePath(
    `/user/dashboard/organizations/${project.organizationId}/projects`,
  );
  revalidatePath(
    `/user/dashboard/organizations/${project.organizationId}/projects/${updated.slug}`,
  );
  redirect(
    `/user/dashboard/organizations/${project.organizationId}/projects/${updated.slug}`,
  );
}

/**
 * Supprime un projet
 */
export async function deleteProjectAction(projectId: string, userId: string) {
  const project = await checkProjectAccess(projectId, userId);
  const orgId = project.organizationId;
  const orgSlug = project.organization.slug;

  // Suppression (les relations comme tasks, comments sont en cascade selon ton schéma)
  await prisma.project.delete({ where: { id: projectId } });

  revalidatePath(`/user/dashboard/organizations/${orgSlug}/projects`);
  redirect(`/user/dashboard/organizations/${orgSlug}/projects`);
}
