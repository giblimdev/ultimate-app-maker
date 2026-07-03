// actions/organizations.ts
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { slugify } from "@/utils/slugify";

// Schéma de validation partagé
const organizationSchema = z.object({
  name: z.string().min(1, "Le nom est requis").max(100),
  slug: z.string().optional(),
  description: z.string().nullable().optional(),
  logo: z.string().url("URL invalide").nullable().optional(),
});

export type OrganizationFormData = z.infer<typeof organizationSchema>;

/**
 * Récupère toutes les organisations dont un utilisateur est membre
 */
export async function getOrganizationsByUser(userId: string) {
  const memberships = await prisma.organizationMember.findMany({
    where: { userId },
    include: {
      organization: {
        include: {
          projects: {
            select: { id: true, title: true, slug: true, status: true },
            orderBy: { updatedAt: "desc" },
            take: 3,
          },
        },
      },
    },
    orderBy: { joinedAt: "desc" },
  });
  return memberships.map((m) => m.organization);
}

/**
 * Récupère une organisation par son slug (vérifie l'accès)
 */
export async function getOrganizationBySlug(slug: string, userId: string) {
  const organization = await prisma.organization.findUnique({
    where: { slug },
    include: {
      members: {
        include: {
          user: { select: { id: true, name: true, email: true, image: true } },
        },
      },
      projects: { orderBy: { updatedAt: "desc" } },
    },
  });
  if (!organization) throw new Error("Organisation introuvable");
  const isMember = organization.members.some((m) => m.userId === userId);
  if (!isMember) throw new Error("Accès non autorisé");
  return organization;
}

/**
 * Crée une nouvelle organisation
 */
export async function createOrganizationAction(
  data: OrganizationFormData,
  userId: string,
) {
  // Validation
  const validated = organizationSchema.parse(data);

  // Génération du slug
  let slug = validated.slug?.trim();
  if (!slug) slug = slugify(validated.name);
  else slug = slugify(slug);

  // Vérification unicité
  const existing = await prisma.organization.findUnique({ where: { slug } });
  if (existing) throw new Error("Ce slug est déjà utilisé.");

  // Création en transaction
  const organization = await prisma.$transaction(async (tx) => {
    const org = await tx.organization.create({
      data: {
        name: validated.name,
        slug,
        description: validated.description ?? null,
        logo: validated.logo ?? null,
        createdBy: { connect: { id: userId } },
      },
    });
    await tx.organizationMember.create({
      data: {
        userId,
        organizationId: org.id,
        role: "OWNER",
      },
    });
    return org;
  });

  revalidatePath("/user/dashboard/organizations");
  redirect(`/user/dashboard/organizations/${organization.slug}`);
}

/**
 * Met à jour une organisation existante (nécessite rôle OWNER ou ADMIN)
 */
export async function updateOrganizationAction(
  organizationId: string,
  data: OrganizationFormData,
  userId: string,
) {
  // Vérification des droits
  const member = await prisma.organizationMember.findFirst({
    where: {
      userId,
      organizationId,
      role: { in: ["OWNER", "ADMIN"] },
    },
  });
  if (!member)
    throw new Error(
      "Permission refusée. Seuls les propriétaires ou administrateurs peuvent modifier.",
    );

  const validated = organizationSchema.parse(data);

  // Gestion du slug
  let slug = validated.slug?.trim();
  if (slug) {
    slug = slugify(slug);
    const existing = await prisma.organization.findFirst({
      where: { slug, NOT: { id: organizationId } },
    });
    if (existing)
      throw new Error("Ce slug est déjà utilisé par une autre organisation.");
  } else if (validated.name) {
    slug = slugify(validated.name);
    // Optionnel : vérifier l'unicité si le slug change par rapport à l'ancien
  }

  const updateData: any = {
    name: validated.name,
    description: validated.description ?? null,
    logo: validated.logo ?? null,
  };
  if (slug) updateData.slug = slug;

  const organization = await prisma.organization.update({
    where: { id: organizationId },
    data: updateData,
  });

  revalidatePath(`/user/dashboard/organizations/${organization.slug}`);
  revalidatePath("/user/dashboard/organizations");
  redirect(`/user/dashboard/organizations/${organization.slug}`);
}

/**
 * Supprime une organisation (seulement OWNER)
 */
export async function deleteOrganizationAction(
  organizationId: string,
  userId: string,
) {
  const member = await prisma.organizationMember.findFirst({
    where: { userId, organizationId, role: "OWNER" },
  });
  if (!member)
    throw new Error("Seul le propriétaire peut supprimer l’organisation.");

  const org = await prisma.organization.findUnique({
    where: { id: organizationId },
    select: { slug: true },
  });

  await prisma.organization.delete({ where: { id: organizationId } });

  revalidatePath("/user/dashboard/organizations");
  redirect("/user/dashboard/organizations");
}
