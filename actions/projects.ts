// actions/projects.ts
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { slugify } from "@/utils/slugify";

// Schéma de validation pour la création d’un projet
const projectCreateSchema = z.object({
  title: z.string().min(1, "Le titre est requis").max(100),
  slug: z.string().optional(),
  description: z.string().optional().nullable(),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).default("DRAFT"),
});

export type ProjectCreateInput = z.infer<typeof projectCreateSchema>;

/**
 * Récupère tous les projets accessibles à un utilisateur
 * (projets des organisations dont l'utilisateur est membre)
 */
export async function getProjectsByUser(userId: string) {
  // Récupérer les organisations de l'utilisateur
  const memberships = await prisma.organizationMember.findMany({
    where: { userId },
    select: { organizationId: true },
  });
  const orgIds = memberships.map((m) => m.organizationId);

  if (orgIds.length === 0) return [];

  const projects = await prisma.project.findMany({
    where: { organizationId: { in: orgIds } },
    include: {
      organization: { select: { name: true, slug: true } },
      createdBy: { select: { name: true, email: true } },
      tasks: { select: { id: true } },
    },
    orderBy: { updatedAt: "desc" },
  });
  return projects;
}

/**
 * Récupère tous les projets d'une organisation spécifique
 * (vérifie que l'utilisateur est membre)
 */
export async function getProjectsByOrganization(
  organizationId: string,
  userId: string,
) {
  // Vérifier que l'utilisateur est membre de l'organisation
  const member = await prisma.organizationMember.findUnique({
    where: { userId_organizationId: { userId, organizationId } },
  });
  if (!member) throw new Error("Vous n’êtes pas membre de cette organisation.");

  const projects = await prisma.project.findMany({
    where: { organizationId },
    include: {
      createdBy: { select: { name: true, email: true } },
      tasks: { select: { id: true } },
    },
    orderBy: { updatedAt: "desc" },
  });
  return projects;
}

/**
 * Crée un nouveau projet dans une organisation
 */
export async function createProjectAction(
  data: ProjectCreateInput,
  organizationId: string,
  userId: string,
) {
  // Vérifier que l'utilisateur est membre et a les droits (OWNER, ADMIN, MANAGER, DEVELOPER)
  const member = await prisma.organizationMember.findFirst({
    where: {
      userId,
      organizationId,
      role: { in: ["OWNER", "ADMIN", "MANAGER", "DEVELOPER"] },
    },
  });
  if (!member) throw new Error("Permission refusée pour créer un projet.");

  // Valider les données
  const validated = projectCreateSchema.parse(data);

  // Générer le slug
  let baseSlug = validated.slug?.trim()
    ? slugify(validated.slug)
    : slugify(validated.title);
  let slug = baseSlug;
  let counter = 1;
  while (
    await prisma.project.findFirst({
      where: { slug, organizationId },
    })
  ) {
    slug = `${baseSlug}-${counter++}`;
  }

  // Créer le projet
  const project = await prisma.project.create({
    data: {
      title: validated.title,
      slug,
      description: validated.description || null,
      status: validated.status,
      organizationId,
      createdById: userId,
    },
  });

  // Revalider et rediriger
  revalidatePath(`/user/dashboard/organizations/${organizationId}/projects`);
  redirect(
    `/user/dashboard/organizations/${organizationId}/projects/${project.slug}`,
  );
}
