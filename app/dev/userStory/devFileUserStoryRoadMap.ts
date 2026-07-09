//@/app/dev/userStory/

/*
Phase 1 : Fondation (Types & Utils)À faire en premier.Ordre
Fichier
Raison
1
features/user-story/user-story.types.ts
Types de base (DTO, FormValues, etc.)
2
lib/validation/user-story.ts
Schémas Zod (utilisé partout)
3
features/user-story/user-story.mapper.ts
Mapper (toDto, toForm, fromForm)
4
features/user-story/user-story.constants.ts
Constantes

Phase 2 : Data Layer (Base de données)Ordre
Fichier
Raison


5
features/user-story/data/queries.ts
Requêtes de lecture Prisma
6
features/user-story/data/mutations.ts
Mutations Prisma (create, update, delete, reorder)

Phase 3 : Server ActionsOrdre
Fichier
Raison



7
actions/user-story/getUserStories.ts
Get de base (utilisé dans la page principale)
8
actions/user-story/getEpicUserStories.ts
Variante par epic



9
actions/user-story/createUserStory.ts
Création
10
actions/user-story/updateUserStory.ts
Modification





11
actions/user-story/deleteUserStory.ts
Suppression
12
actions/user-story/reorderUserStories.ts
Réordonnancement

Phase 4 : State ManagementOrdre
Fichier
Raison
13
stores/userStoryStore.ts
Zustand store (dépend des actions)





Phase 5 : Composants UI (du plus petit au plus grand)Ordre
Fichier
Raison
14
features/user-story/components/UserStoryColumns.tsx
Colonnes du tableau
15
features/user-story/components/UserStoryForm.tsx
Formulaire









16
features/user-story/components/UserStoryHeader.tsx
En-tête simple


17
features/user-story/components/UserStoryDeleteDialog.tsx
Dialogue suppression


18
features/user-story/components/UserStoryDialog.tsx
Dialogue create/edit
19
features/user-story/components/UserStoryPage.tsx
Page principale (orchestrateur)

Phase 6 : Pages Next.js (SSR)Ordre
Fichier
Raison
20
app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/user-stories/page.tsx
Page principale
21
app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/epics/[epicId]/user-stories/page.tsx
Page par epic (optionnelle)
22
app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/user-stories/[userStoryId]/page.tsx


*/
