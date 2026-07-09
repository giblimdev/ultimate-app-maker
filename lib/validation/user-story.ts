//

/*

path: "lib/validation/user-story.ts",
    displayOrder: 20,
    role: "Schémas Zod",
    responsibilities: [
      "CreateUserStorySchema : name (min1), slug (regex), description optionnel, isActive (default true)",
      "UpdateUserStorySchema : CreateUserStorySchema.partial()",
    ],
    fonctionnement: "Exporte les schémas.",
    useby: [
      "features/user-story/components/UserStoryForm.tsx",
      "actions/user-story/createUserStory.ts",
      "actions/user-story/updateUserStory.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)"],
    exports: ["CreateUserStorySchema", "UpdateUserStorySchema"],
    sideEffects: [],
    status: "to-dev",
    type: "validation",
*/
import { z } from "zod";

/**
 * Schéma de validation pour la création d'une user story.
 * - name : requis, au moins 1 caractère.
 * - slug : requis, doit respecter une regex (lettres minuscules, chiffres et tirets).
 * - description : optionnel, chaîne de caractères.
 * - isActive : optionnel, booléen, par défaut true.
 */
export const CreateUserStorySchema = z.object({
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
 * Schéma de validation pour la mise à jour d'une user story.
 * Tous les champs sont optionnels (mise à jour partielle).
 */
export const UpdateUserStorySchema = CreateUserStorySchema.partial();
