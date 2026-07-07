//

/*
🔹 Phase 1 – Fondations (indépendantes)
Ces fichiers ne dépendent de rien d’autre que de TypeScript / Zod / utilitaires globaux.

features/project/project.types.ts
– Définit les DTO Project, ProjectFormValues, ProjectFilters.
– Utilisé par tous les autres fichiers.

lib/validation/project.ts
– Schémas Zod (CreateProjectSchema, UpdateProjectSchema).
– Dépend de zod et des types (mais peut être écrit en parallèle).

features/project/project.constants.ts
– Constantes (DEFAULT_VIEW, DEFAULT_SORT).
– Aucune dépendance.

features/project/project.mapper.ts
– Fonctions toDto, toForm, fromForm.
– Dépend de slugify et des types.

🔹 Phase 2 – Accès aux données (Data Layer)
Ces fichiers utilisent Prisma et sont indépendants des actions / composants.

features/project/data/queries.ts
– getProjectsByTeam, getProjectById.
– Dépend de prisma et des types Prisma.

features/project/data/mutations.ts
– createProject, updateProject, deleteProject, reorderProjects.
– Dépend de prisma et des types (TeamFormValues utilisé en interne).

🔹 Phase 3 – Server Actions (logique métier)
Ces fichiers orchestrent auth, validation, appel aux mutations, revalidation.

actions/project/getProjects.ts
– Appelle queries.getProjectsByTeam et mapper.toDto.

actions/project/createProject.ts
– Appelle mutations.createProject et revalidatePath.

actions/project/updateProject.ts
– Appelle mutations.updateProject.

actions/project/deleteProject.ts
– Appelle mutations.deleteProject.

actions/project/reorderProjects.ts
– Appelle mutations.reorderProjects.

🔹 Phase 4 – Store Zustand (état client)
Utilise les actions pour communiquer avec le serveur.

stores/projectStore.ts
– Dépend des types Project et des actions (getProjects, reorderProjectsAction).
– Gère le state, les updates optimistes, le rollback.

🔹 Phase 5 – Composants UI (React)
Dépendent des types, du store et des actions.

features/project/components/ProjectColumns.tsx
– Définit les colonnes du tableau (utilise DragHandle générique).

features/project/components/ProjectForm.tsx
– Formulaire avec React Hook Form + Zod.
– Dépend de CreateProjectSchema et des types.

features/project/components/ProjectDialog.tsx
– Wrapper CrudFormDialog + ProjectForm.
– Appelle createProjectAction / updateProjectAction.

features/project/components/ProjectDeleteDialog.tsx
– Utilise ConfirmDialog et deleteProjectAction.

features/project/components/ProjectHeader.tsx
– UI pure, affiche le titre et le compteur.

features/project/components/ProjectPage.tsx
– Conteneur principal : hydratation du store, orchestration des dialogues, liaison avec CrudToolbar / CrudTable.
– Dépend de tous les composants ci-dessus, du store et des actions.

🔹 Phase 6 – Page Next.js (SSR)
Point d’entrée côté serveur.

app/workspaces/[workspaceId]/teams/[teamId]/projects/page.tsx
– Server Component asynchrone.
– Appelle getProjects et rend ProjectPage.

✅ Pourquoi cet ordre ?
Phase 1 : pose les bases de données partagées (types, validation, mapping).

Phase 2 : construit l’accès à la base, réutilisable partout.

Phase 3 : ajoute la couche métier (auth, validation, cache).

Phase 4 : prépare l’état client pour l’UI.

Phase 5 : assemble l’interface utilisateur en s’appuyant sur les couches précédentes.

Phase 6 : branche la page finale.
*/
/*

model Project {
  id           String        @id @default(cuid())
  name         String
  displayOrder Int           @default(0)
  description  String?
  slug         String
  status       ProjectStatus @default(DRAFT)
  teamId       String
  creatorId    String
  isActive     Boolean       @default(true)
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt

  team        Team        @relation(fields: [teamId], references: [id], onDelete: Cascade)
  creator     User        @relation(fields: [creatorId], references: [id])
  schemas     Schema[]
  epics       Epic[]
  personas    Persona[]
  userStories UserStory[]
  features    Feature[]
  artefacts   Artefact[]
  sprints     Sprint[]

  @@unique([teamId, slug])
  @@index([teamId])
  @@index([status])
}



*/
