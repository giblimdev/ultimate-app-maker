//@/app/dev/userStory/

/*

📋 Ordre de développement – Module Epic
✅ Phase 1 – Fondations (indépendantes)
Étape	Fichier	Dépendances
1	features/epic/epic.types.ts	Aucune
2	lib/validation/epic.ts	epic.types.ts
3	features/epic/epic.constants.ts	epic.types.ts
4	features/epic/epic.mapper.ts	epic.types.ts, slugify.ts
✅ Phase 2 – Accès aux données (Prisma)
Étape	Fichier	Dépendances
5	features/epic/data/queries.ts	prisma.ts, epic.types.ts
6	features/epic/data/mutations.ts	prisma.ts, epic.types.ts
✅ Phase 3 – Server Actions
Étape	Fichier	Dépendances
7	actions/epic/getEpics.ts	queries.ts, mapper.ts, auth.ts
8	actions/epic/createEpic.ts	mutations.ts, validation/epic.ts, mapper.ts
9	actions/epic/updateEpic.ts	mutations.ts, validation/epic.ts
10	actions/epic/deleteEpic.ts	mutations.ts
11	actions/epic/reorderEpics.ts	mutations.ts
✅ Phase 4 – Store Zustand
Étape	Fichier	Dépendances
12	stores/epicStore.ts	epic.types.ts
✅ Phase 5 – Composants UI
Étape	Fichier	Dépendances
13	features/epic/components/EpicForm.tsx	types.ts, validation/epic.ts, constants.ts
14	features/epic/components/EpicDialog.tsx	EpicForm.tsx, createEpicAction, updateEpicAction, mapper.ts
15	features/epic/components/EpicDeleteDialog.tsx	ConfirmDialog.tsx, deleteEpicAction
16	features/epic/components/EpicColumns.tsx	types.ts, constants.ts, DragHandle.tsx
17	features/epic/components/EpicHeader.tsx	types.ts
✅ Phase 6 – Orchestrateur et Page SSR
Étape	Fichier	Dépendances
18	features/epic/components/EpicPage.tsx	Store, Header, Columns, Dialog, DeleteDialog, CrudToolbar, CrudTable, reorderEpicsAction
19	app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/epics/page.tsx	getEpicsAction, EpicPage.tsx
🧠 Résumé des dépendances clés
text
types.ts
   ↓
validation.ts → constants.ts → mapper.ts
   ↓                      ↓
queries.ts        mutations.ts
   ↓                      ↓
getEpics.ts    create/update/delete/reorder
   ↓                      ↓
epicStore.ts ←────────────────┘
   ↓
EpicForm → EpicDialog → EpicDeleteDialog
   ↓
EpicColumns → EpicHeader → EpicPage → page.tsx
✅ Conseils de développement
Ne sautez pas d’étape : chaque fichier sert de base au suivant.

Testez après chaque phase :

Phase 1 : vérifiez les types et les schémas.

Phase 2 : testez les requêtes Prisma avec une base de test.

Phase 3 : testez les actions via des appels fetch simulés.

Phase 4 : testez le store avec des données mockées.

Phase 5 : testez les composants UI en isolation.

Phase 6 : testez la page complète en navigation.

*/
