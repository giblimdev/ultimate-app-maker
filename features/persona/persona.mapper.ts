//
/*
 path: "features/persona/persona.mapper.ts",
    displayOrder: 18,
    role: "Transformation de données",
    responsibilities: [
      "toDto(prismaPersona): Persona — Prisma -> DTO",
      "toForm(persona): PersonaFormValues — Persona -> valeurs du formulaire",
      "fromForm(values, projectId, creatorId): PersonaFormValues -> input Prisma",
    ],
    fonctionnement: "Fonctions de mapping pures.",
    useby: [
      "actions/persona/getPersonas.ts",
      "actions/persona/createPersona.ts",
      "features/persona/components/PersonaDialog.tsx",
    ],
    props: ["Aucune"],
    imports: [
      "Persona (type Prisma)",
      "Persona, PersonaFormValues (DTO types)",
    ],
    exports: ["personaMapper"],
    sideEffects: [],
    status: "to-dev",
    note: "fromForm doit générer le slug via slugify.",
    type: "mapper",
*/

import type { Persona as PrismaPersona } from "@/lib/generated/prisma/client";
import type { Persona, PersonaFormValues } from "./persona.types";
import { slugify } from "@/lib/utils/slugify";

/**
 * Mappeur pure pour les données de persona.
 * Assure la transformation entre :
 * - Prisma (modèle base de données)
 * - DTO métier (Persona)
 * - Valeurs de formulaire (PersonaFormValues)
 */
export const personaMapper = {
  /**
   * Transforme un objet Prisma Persona en DTO Persona.
   * @param prisma - Le persona tel que retourné par Prisma
   * @returns Le DTO Persona (avec dates en Date)
   */
  toDto(prisma: PrismaPersona): Persona {
    return {
      id: prisma.id,
      name: prisma.name,
      displayOrder: prisma.displayOrder,
      description: prisma.description ?? undefined,
      slug: prisma.slug,
      projectId: prisma.projectId,
      creatorId: prisma.creatorId,
      isActive: prisma.isActive,
      createdAt: prisma.createdAt, // conserve Date
      updatedAt: prisma.updatedAt, // conserve Date
    };
  },

  /**
   * Transforme un DTO Persona en valeurs de formulaire (pour l'édition).
   * @param persona - Le DTO Persona
   * @returns Les valeurs du formulaire
   */
  toForm(persona: Persona): PersonaFormValues {
    return {
      name: persona.name,
      slug: persona.slug,
      description: persona.description,
      isActive: persona.isActive,
    };
  },

  /**
   * Transforme les valeurs du formulaire en objet d'entrée Prisma pour la création.
   * Génère le slug à partir du nom si non fourni.
   * @param values - Les valeurs du formulaire
   * @param projectId - ID du projet parent
   * @param creatorId - ID de l'utilisateur créateur
   * @returns L'objet d'entrée compatible avec Prisma.PersonaCreateInput
   */
  fromForm(values: PersonaFormValues, projectId: string, creatorId: string) {
    const slug = values.slug || slugify(values.name);

    return {
      name: values.name,
      slug,
      description: values.description,
      isActive: values.isActive ?? true,
      projectId,
      creatorId,
      // displayOrder sera calculé dans la mutation (max + 1)
    };
  },
};
