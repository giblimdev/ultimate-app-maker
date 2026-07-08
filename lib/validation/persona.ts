//

/*
 path: "lib/validation/persona.ts",
    displayOrder: 17,
    role: "Schémas Zod",
    responsibilities: [
      "CreatePersonaSchema : name (min1), slug (regex), description optionnel, isActive (default true)",
      "UpdatePersonaSchema : CreatePersonaSchema.partial()",
    ],
    fonctionnement: "Exporte les schémas.",
    useby: [
      "features/persona/components/PersonaForm.tsx",
      "actions/persona/createPersona.ts",
      "actions/persona/updatePersona.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)"],
    exports: ["CreatePersonaSchema", "UpdatePersonaSchema"],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug doit correspondre à une regex similaire aux autres modules.",
    type: "validation",
*/

/*
model Persona {
  id           String   @id @default(cuid())
  name         String
  displayOrder Int      @default(0)
  description  String?
  slug         String
  projectId    String
  creatorId    String
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  creator User    @relation(fields: [creatorId], references: [id])

  @@unique([projectId, slug])
  @@index([projectId])
}
*/

import { z } from "zod";

/**
 * Schéma de validation pour la création d'un persona.
 * - name : requis, au moins 1 caractère.
 * - slug : requis, doit respecter une regex (lettres minuscules, chiffres et tirets).
 * - description : optionnel, chaîne de caractères.
 * - isActive : optionnel, booléen, par défaut true.
 */
export const CreatePersonaSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  slug: z
    .string()
    .min(1, "Le slug est requis")
    .regex(
      /^[a-z0-9-]+$/,
      "Le slug ne peut contenir que des lettres minuscules, des chiffres et des tirets",
    ),
  description: z.string().optional(),
  isActive: z.boolean().default(true),
});

/**
 * Schéma de validation pour la mise à jour d'un persona.
 * Tous les champs sont optionnels (mise à jour partielle).
 */
export const UpdatePersonaSchema = CreatePersonaSchema.partial();
