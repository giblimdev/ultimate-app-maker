// actions/organization.ts
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { slugify } from "@/utils/slugify";

// Schéma de validation partagé (identique à organizations.ts)
const organizationSchema = z.object({
  name: z.string().min(1, "Le nom est requis").max(100),
  slug: z.string().optional(),
  description: z.string().nullable().optional(),
  logo: z.string().url("URL invalide").nullable().optional(),
});

export type OrganizationUpdateInput = z.infer<typeof organizationSchema>;

/**
 * Récupère une organisation par son ID (vérifie l’accès membre)
 */
export async function getOrganizationById(
  organizationId: string,
  userId: string,
) {
  const organization = await prisma.organization.findUnique({
    where: { id: organizationId },
    include: {
      members: {
        include: { user: { select: { id: true, name: true, email: true } } },
      },
      projects: { orderBy: { updatedAt: "desc" }, take: 10 },
      _count: { select: { members: true, projects: true } },
    },
  });
  if (!organization) throw new Error("Organisation introuvable");
  const isMember = organization.members.some((m) => m.userId === userId);
  if (!isMember) throw new Error("Accès non autorisé");
  return organization;
}

/**
 * Met à jour une organisation (nécessite rôle OWNER ou ADMIN)
 */
export async function updateOrganizationAction(
  organizationId: string,
  data: OrganizationUpdateInput,
  userId: string,
) {
  // Vérifier les droits
  const member = await prisma.organizationMember.findFirst({
    where: { userId, organizationId, role: { in: ["OWNER", "ADMIN"] } },
  });
  if (!member) throw new Error("Permission refusée (OWNER ou ADMIN requis).");

  const validated = organizationSchema.parse(data);

  // Gestion du slug
  let slug = validated.slug?.trim();
  let finalSlug: string | undefined;
  if (slug) {
    finalSlug = slugify(slug);
    const existing = await prisma.organization.findFirst({
      where: { slug: finalSlug, NOT: { id: organizationId } },
    });
    if (existing)
      throw new Error("Ce slug est déjà utilisé par une autre organisation.");
  } else if (validated.name) {
    finalSlug = slugify(validated.name);
    // Optionnel : vérifier l'unicité si le slug change
    const existing = await prisma.organization.findFirst({
      where: { slug: finalSlug, NOT: { id: organizationId } },
    });
    if (existing) {
      // Conflit – on peut lever une erreur ou ajouter un suffixe
      // Ici on lève une erreur pour laisser le choix à l'utilisateur
      throw new Error(
        "Le slug généré à partir du nom est déjà pris. Veuillez fournir un slug personnalisé.",
      );
    }
  }

  const updateData: any = {
    name: validated.name,
    description: validated.description ?? null,
    logo: validated.logo ?? null,
  };
  if (finalSlug) updateData.slug = finalSlug;

  const updated = await prisma.organization.update({
    where: { id: organizationId },
    data: updateData,
  });

  revalidatePath(`/user/dashboard/organizations/${updated.slug}`);
  revalidatePath("/user/dashboard/organizations");
  redirect(`/user/dashboard/organizations/${updated.slug}`);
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
    throw new Error("Seul le propriétaire peut supprimer cette organisation.");

  const org = await prisma.organization.findUnique({
    where: { id: organizationId },
    select: { slug: true },
  });

  await prisma.organization.delete({ where: { id: organizationId } });

  revalidatePath("/user/dashboard/organizations");
  redirect("/user/dashboard/organizations");
}
