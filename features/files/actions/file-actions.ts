"use server";

import { createSafeActionClient } from "next-safe-action";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getConnectedUser } from "@/utils/GetConnectedUser";

const actionClient = createSafeActionClient();

// ==========================================
// SCHÉMAS DE VALIDATION ZOD
// ==========================================

// Schéma pour un fichier (Création)
const fileSchema = z.object({
  name: z.string().min(1),
  type: z.enum(["FILE", "FOLDER"]),
  path: z.string().min(1),
  categoryFile: z
    .enum([
      "PAGE",
      "COMPONENT",
      "ACTION",
      "HOOK",
      "STORE",
      "UTIL",
      "SERVICE",
      "STYLE",
      "CONFIG",
      "OTHER",
    ])
    .optional()
    .nullable(),
  fileType: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  itemScrumId: z.string().optional().nullable(),
  parentId: z.string().optional().nullable(),
});

// Schéma pour la mise à jour (Édition)
const updateFileSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).optional(),
  path: z.string().min(1).optional(),
  categoryFile: z
    .enum([
      "PAGE",
      "COMPONENT",
      "ACTION",
      "HOOK",
      "STORE",
      "UTIL",
      "SERVICE",
      "STYLE",
      "CONFIG",
      "OTHER",
    ])
    .optional()
    .nullable(),
  fileType: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
});

// Schéma pour le changement de dossier parent (DnD)
const updateFileParentSchema = z.object({
  fileId: z.string().min(1),
  newParentId: z.string().nullable(), // null si on le met à la racine
});

// Schéma pour la suppression
const deleteFileSchema = z.object({
  id: z.string().min(1),
});

// Schéma pour la création multiple (JSON)
const bulkCreateFilesSchema = z.object({
  itemScrumId: z.string().min(1),
  files: z.array(z.any()),
});

// ==========================================
// ACTIONS
// ==========================================

// --- CREATE (Multiple / JSON) ---
export const bulkCreateFiles = actionClient
  .schema(bulkCreateFilesSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      const { itemScrumId, files } = parsedInput;

      const filesToCreate = files.map((file: any) => ({
        ...file,
        itemScrumId,
        displayOrder: file.displayOrder || 0,
      }));

      await prisma.projectItemFile.createMany({
        data: filesToCreate,
      });

      return { success: true };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Impossible d'importer les fichiers." };
    }
  });

// --- CREATE (Simple / Formulaire) ---
export const createFile = actionClient
  .schema(fileSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      const file = await prisma.projectItemFile.create({
        data: parsedInput,
      });

      return { success: true, file };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Impossible de créer le fichier." };
    }
  });

// --- UPDATE (Édition générale) ---
export const updateFile = actionClient
  .schema(updateFileSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      const { id, ...data } = parsedInput;

      const updatedFile = await prisma.projectItemFile.update({
        where: { id },
        data,
      });

      return { success: true, file: updatedFile };
    } catch (error) {
      console.error(error);
      return {
        success: false,
        error: "Impossible de mettre à jour le fichier.",
      };
    }
  });

// --- UPDATE (Changement de parent pour le DnD) ---
export const updateFileParent = actionClient
  .schema(updateFileParentSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      const { fileId, newParentId } = parsedInput;

      // Vérification basique pour éviter qu'un dossier se contienne lui-même
      if (fileId === newParentId) {
        throw new Error("Un dossier ne peut pas être son propre parent.");
      }

      const updatedFile = await prisma.projectItemFile.update({
        where: { id: fileId },
        data: { parentId: newParentId },
      });

      return { success: true, file: updatedFile };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Impossible de déplacer le fichier." };
    }
  });

// --- DELETE ---
export const deleteFile = actionClient
  .schema(deleteFileSchema)
  .action(async ({ parsedInput }) => {
    try {
      const user = await getConnectedUser();
      if (!user) throw new Error("Non autorisé");

      // Rappel : Grâce au onDelete: SetNull dans le schéma Prisma,
      // les fichiers/dossiers enfants de cet item auront leur parentId mis à null automatiquement.
      await prisma.projectItemFile.delete({
        where: { id: parsedInput.id },
      });

      return { success: true };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Impossible de supprimer le fichier." };
    }
  });
