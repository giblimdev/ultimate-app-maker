//

/*
path: "features/persona/persona.types.ts",
    displayOrder: 16,
    role: "Typage métier",
    responsibilities: ["Persona (DTO)", "PersonaFormValues", "PersonaFilters"],
    fonctionnement: "Interfaces TypeScript pures.",
    useby: [
      "features/persona/*",
      "stores/personaStore.ts",
      "actions/persona/*",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["Persona", "PersonaFormValues", "PersonaFilters"],
    sideEffects: [],
    status: "to-dev",
    note: "Persona n'a pas de statut (contrairement à Project).",
    type: "types",
  },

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
/**
 * DTO (Data Transfer Object) pour un Persona.
 * Correspond au modèle Prisma, mais avec les dates en Date (ou string ?)
 * On garde Date pour rester cohérent avec Prisma.
 */
export interface Persona {
  id: string;
  name: string;
  displayOrder: number;
  description?: string;
  slug: string;
  projectId: string;
  creatorId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Valeurs du formulaire de création / modification.
 * Les champs obligatoires sont ceux requis par le schéma Zod.
 */
export interface PersonaFormValues {
  name: string;
  slug: string;
  description?: string;
  isActive?: boolean;
}

/**
 * Filtres de recherche / affichage.
 * (peut être étendu plus tard)
 */
export interface PersonaFilters {
  search?: string;
  isActive?: boolean;
}
