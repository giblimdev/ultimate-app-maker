//app/dev/persona/dev/devFilePersonaRoadMap

/*
Ordre de développement recommandé
✅ Phase 0 – Prérequis (vérification)
Assure-toi que les composants génériques existent :

CrudToolbar, CrudTable, CrudFormDialog, ConfirmDialog, CardGrid, KanbanBoard, TreeView

Si certains manquent, commence par les implémenter (ou adapter ceux d’Epic/Project).

✅ Phase 1 – Types, validation, constantes et mapper (couche métier pure)
Ces fichiers ne dépendent de rien d’autre que TypeScript et Zod. Ils seront utilisés partout.

features/persona/persona.types.ts – DTO, FormValues, Filters

lib/validation/persona.ts – Schémas Zod (CreatePersonaSchema, UpdatePersonaSchema)

features/persona/persona.constants.ts – Constantes (DEFAULT_VIEW, DEFAULT_SORT)

features/persona/persona.mapper.ts – Transformations entre Prisma, DTO et FormValues

✅ Phase 2 – Data Layer (accès à la base de données)
Ces fonctions sont pures (pas d’auth, pas de revalidation). Elles seront utilisées par les Server Actions.

features/persona/data/queries.ts – getPersonasByProject, getPersonaById

features/persona/data/mutations.ts – createPersona, updatePersona, deletePersona, reorderPersonas

✅ Phase 3 – Server Actions
Elles dépendent des data layer, du mapper et des schémas Zod.

actions/persona/getPersonas.ts

actions/persona/createPersona.ts

actions/persona/updatePersona.ts

actions/persona/deletePersona.ts

actions/persona/reorderPersonas.ts

✅ Phase 4 – Store Zustand
Le store utilise les actions (notamment getPersonas et reorderPersonasAction).

stores/personaStore.ts

✅ Phase 5 – Composants UI (dans l’ordre du plus simple au plus complexe)
Ces composants utilisent les types, le mapper, les actions et le store.

components/persona/PersonaHeader.tsx – UI pur

components/persona/PersonaColumns.tsx – Définition des colonnes (pure)

components/persona/PersonaForm.tsx – Formulaire (react-hook-form + Zod)

components/persona/PersonaDialog.tsx – Wrapper du formulaire avec actions

components/persona/PersonaDeleteDialog.tsx – Confirmation de suppression

✅ Phase 6 – Page orchestratrice (composant client)
components/persona/PersonaPage.tsx – Rassemble tous les composants, utilise le store, gère les états locaux (dialogues, recherche, vue).

Astuce : tu peux commencer à tester avec des données mockées avant de brancher le store.

✅ Phase 7 – Page Next.js (SSR)
app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/personas/page.tsx – Appelle getPersonas et rend PersonaPage.

✅ Phase 8 – Tests et intégration
Vérifie le bon fonctionnement du CRUD (création, édition, suppression, réorganisation).

Corrige les éventuels problèmes d’imports, de typage ou de revalidation.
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
