// devEpicFilesData.ts

export interface ModuleFile {
  path: string;
  displayOrder: number;
  role: string;
  responsibilities: string[];
  fonctionnement: string;
  useby: string[];
  props?: string[];
  imports: string[];
  exports: string[];
  sideEffects: string[];
  status: string;
  type: string;
  note?: string;
}

/*
model Feature {
  id           String  @id @default(cuid())
  name         String
  displayOrder Int     @default(0)
  category     String   // ex: "Backend", "Frontend", "Design", "DevOps", "QA"
  description  String?
  slug         String
  projectId    String
  creatorId    String
  parentId     String?  // pour la hiérarchie

  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  project  Project   @relation(fields: [projectId], references: [id], onDelete: Cascade)
  creator  User      @relation(fields: [creatorId], references: [id])
  parent   Feature?  @relation("FeatureHierarchy", fields: [parentId], references: [id], onDelete: SetNull)
  children Feature[] @relation("FeatureHierarchy")

  @@unique([projectId, slug])
  @@index([projectId])
}
*/

export const FeatureFiles: ModuleFile[] = [
  // ============================================================
  // 1. PAGE NEXT.JS
  // ============================================================
  {
    path: "app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/epics/page.tsx",
    displayOrder: 1,
    role: "Page SSR des epics d'un projet",
    responsibilities: [
      "Récupérer les paramètres d'URL : workspaceId, teamId, projectId",
      "Charger les données initiales via getEpics (Server Action)",
      "Passer initialEpics, projectId, teamId, workspaceId à EpicPage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module Epic pour un projet donné.",
    useby: ["Liens internes / partage d'URL"],
    imports: ["getEpics (action)", "EpicPage"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "La route est dynamique : /workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/epics",
    type: "page",
  },

  // ============================================================
  // 2. COMPOSANTS MÉTIER (features/epic/components/)
  // ============================================================
  {
    path: "features/epic/components/EpicPage.tsx",
    displayOrder: 2,
    role: "Conteneur principal et orchestrateur",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer EpicHeader, CrudToolbar, CrudTable, EpicDialog, EpicDeleteDialog",
      "Gérer les états locaux des dialogues et de la vue (view: 'table' | 'card' | 'kanban' | 'tree')",
      "Construire les colonnes via EpicColumns",
      "Fournir rowKey='id', onReorder, onMoveUp et onMoveDown à CrudTable",
    ],
    fonctionnement:
      "Composant client. Reçoit initialEpics, projectId, teamId, workspaceId en props. Utilise useEpicStore.",
    useby: [
      "app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/epics/page.tsx",
    ],
    props: [
      "initialEpics: Epic[]",
      "projectId: string",
      "teamId: string",
      "workspaceId: string",
    ],
    imports: [
      "useEpicStore",
      "EpicHeader",
      "CrudToolbar",
      "CrudTable",
      "EpicColumns",
      "EpicDialog",
      "EpicDeleteDialog",
      "useState",
      "useRouter",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Les flèches (onMoveUp/onMoveDown) doivent être branchées sur le store. La vue est gérée via CrudToolbar et passée à CrudTable.",
    type: "component",
  },
  {
    path: "features/epic/components/EpicHeader.tsx",
    displayOrder: 3,
    role: "En‑tête informatif",
    responsibilities: [
      "Afficher le titre, le compteur et éventuellement le nom du projet",
    ],
    fonctionnement: "Composant UI pur.",
    useby: ["features/epic/components/EpicPage.tsx"],
    props: ["count: number", "projectName?: string"],
    imports: ["ListTodo (lucide-react)"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "features/epic/components/EpicColumns.tsx",
    displayOrder: 4,
    role: "Définition des colonnes du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, nom, slug, catégorie (badge), nom du parent (si existant), date de création",
      "NE PAS définir la colonne actions (edit/delete/move) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement:
      "Fonction pure getEpicColumns(epics: Epic[]) retournant ColumnDef<Epic>[]. Utilisée par CrudTable en vue 'table'.",
    useby: ["features/epic/components/EpicPage.tsx"],
    props: ["epics: Epic[] (pour résoudre les noms des parents)"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
    ],
    exports: ["getEpicColumns"],
    sideEffects: [],
    status: "to-dev",
    note: "La colonne drag handle ne doit PAS instancier ses propres listeners.",
    type: "component",
  },
  {
    path: "features/epic/components/EpicForm.tsx",
    displayOrder: 5,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs : nom, slug, description, catégorie (select), parent (select parmi les epics existants), actif",
      "Valider avec Zod (CreateEpicSchema ou UpdateEpicSchema)",
      "Gérer l'état loading",
    ],
    fonctionnement: "Utilise React Hook Form + zodResolver.",
    useby: ["features/epic/components/EpicDialog.tsx"],
    props: [
      "defaultValues?: Partial<EpicFormValues>",
      "onSubmit: (data: EpicFormValues) => Promise<void>",
      "loading?: boolean",
      "availableParents?: Epic[]", // pour le select parent
    ],
    imports: [
      "useForm",
      "zodResolver",
      "CreateEpicSchema",
      "Input, Textarea, Select, Switch, Button",
      "Loader2",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug peut être généré automatiquement à partir du nom (via slugify). Le parent ne peut pas être lui-même (géré par le schéma).",
    type: "component",
  },
  {
    path: "features/epic/components/EpicDialog.tsx",
    displayOrder: 6,
    role: "Dialogue unique de création ET de modification (utilise CrudFormDialog)",
    responsibilities: [
      "Gérer l'ouverture/fermeture",
      "Afficher EpicForm avec les bonnes valeurs",
      "En mode 'create' : appelle createEpicAction",
      "En mode 'edit' : pré‑remplit via epicMapper.toForm(epic), appelle updateEpicAction",
      "Afficher les notifications (toast)",
      "Appeler onSuccess() pour rafraîchir le store",
    ],
    fonctionnement: "Wrapper de CrudFormDialog.",
    useby: ["features/epic/components/EpicPage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "epic?: Epic | null",
      "projectId: string",
      "workspaceId: string",
      "allEpics?: Epic[]", // pour le select parent
      "onSuccess: () => void",
    ],
    imports: [
      "CrudFormDialog",
      "EpicForm",
      "createEpicAction",
      "updateEpicAction",
      "epicMapper (toForm)",
      "useToast",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "workspaceId est nécessaire pour revalidatePath.",
    type: "component",
  },
  {
    path: "features/epic/components/EpicDeleteDialog.tsx",
    displayOrder: 7,
    role: "Confirmation de suppression (utilise ConfirmDialog)",
    responsibilities: [
      "Afficher un message avec le nom de l'epic ciblé",
      "Appeler deleteEpicAction",
      "Afficher les notifications",
    ],
    fonctionnement: "Utilise ConfirmDialog.",
    useby: ["features/epic/components/EpicPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "epic: Epic | null",
      "projectId: string",
      "workspaceId: string",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteEpicAction", "useToast"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "workspaceId est nécessaire pour revalidatePath.",
    type: "component",
  },

  // ============================================================
  // 3. DATA LAYER (features/epic/data/)
  // ============================================================
  {
    path: "features/epic/data/queries.ts",
    displayOrder: 8,
    role: "Requêtes Prisma (lecture)",
    responsibilities: [
      "getEpicsByProject(projectId): Promise<PrismaEpic[]> — triées par displayOrder ASC, incluant le parent pour affichage",
      "getEpicById(id, projectId): Promise<PrismaEpic | null> — vérifie l'appartenance",
    ],
    fonctionnement: "Fonctions async pures, sans auth/revalidatePath.",
    useby: ["actions/epic/getEpics.ts"],
    props: ["Aucune (fonctions)"],
    imports: [
      "prisma (@/lib/prisma)",
      "type Epic as PrismaEpic from @prisma/client",
    ],
    exports: ["getEpicsByProject", "getEpicById"],
    sideEffects: ["Lecture base"],
    status: "to-dev",
    note: "Ne PAS importer auth() ici.",
    type: "server",
  },
  {
    path: "features/epic/data/mutations.ts",
    displayOrder: 9,
    role: "Mutations Prisma (écriture)",
    responsibilities: [
      "createEpic(data, projectId, creatorId) — calcule displayOrder = max + 1, inclut category et parentId",
      "updateEpic(id, projectId, data) — vérifie l'appartenance et évite les cycles de parenté",
      "deleteEpic(id, projectId) — vérifie l'appartenance (les enfants sont mis à NULL via onDelete: SetNull)",
      "reorderEpics(projectId, orderedIds) — transaction pour mettre à jour displayOrder",
    ],
    fonctionnement: "Fonctions async pures, sans auth/revalidatePath.",
    useby: [
      "actions/epic/createEpic.ts",
      "actions/epic/updateEpic.ts",
      "actions/epic/deleteEpic.ts",
      "actions/epic/reorderEpics.ts",
    ],
    props: ["Aucune"],
    imports: ["prisma (@/lib/prisma)", "EpicFormValues (../epic.types)"],
    exports: ["createEpic", "updateEpic", "deleteEpic", "reorderEpics"],
    sideEffects: ["Écriture base"],
    status: "to-dev",
    note: "updateEpic doit empêcher de se définir soi-même comme parent (cycle).",
    type: "server",
  },

  // ============================================================
  // 4. SERVER ACTIONS (actions/epic/)
  // ============================================================
  {
    path: "actions/epic/getEpics.ts",
    displayOrder: 10,
    role: "Récupérer la liste des epics (SSR)",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler queries.getEpicsByProject(projectId)",
      "Mapper via epicMapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne Epic[].",
    useby: ["app/workspaces/.../epics/page.tsx", "stores/epicStore.ts"],
    props: ["projectId: string"],
    imports: ["auth", "getEpicsByProject (queries)", "epicMapper"],
    exports: ["getEpics"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },
  {
    path: "actions/epic/createEpic.ts",
    displayOrder: 11,
    role: "Créer un epic",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec CreateEpicSchema",
      "Appeler mutations.createEpic",
      "Mapper le résultat",
      "revalidatePath(`/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/epics`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/epic/components/EpicDialog.tsx (mode='create')"],
    props: [
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
      "data: unknown",
    ],
    imports: [
      "auth",
      "CreateEpicSchema",
      "createEpic (mutation)",
      "epicMapper",
      "revalidatePath",
    ],
    exports: ["createEpicAction"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },
  {
    path: "actions/epic/updateEpic.ts",
    displayOrder: 12,
    role: "Modifier un epic",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec UpdateEpicSchema",
      "Appeler mutations.updateEpic",
      "revalidatePath",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/epic/components/EpicDialog.tsx (mode='edit')"],
    props: [
      "id: string",
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
      "data: unknown",
    ],
    imports: [
      "auth",
      "UpdateEpicSchema",
      "updateEpic (mutation)",
      "revalidatePath",
    ],
    exports: ["updateEpicAction"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },
  {
    path: "actions/epic/deleteEpic.ts",
    displayOrder: 13,
    role: "Supprimer un epic",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.deleteEpic",
      "revalidatePath",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/epic/components/EpicDeleteDialog.tsx"],
    props: [
      "id: string",
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
    ],
    imports: ["auth", "deleteEpic (mutation)", "revalidatePath"],
    exports: ["deleteEpicAction"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },
  {
    path: "actions/epic/reorderEpics.ts",
    displayOrder: 14,
    role: "Persister le nouvel ordre (pour toutes les vues)",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderEpics(projectId, orderedIds)",
      "revalidatePath",
    ],
    fonctionnement: "Server Action.",
    useby: ["stores/epicStore.ts (commitReorder)"],
    props: [
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
      "orderedIds: string[]",
    ],
    imports: ["auth", "reorderEpics (mutation)", "revalidatePath"],
    exports: ["reorderEpicsAction"],
    sideEffects: [],
    status: "to-dev",
    type: "action",
  },

  // ============================================================
  // 5. STORE (stores/epicStore.ts)
  // ============================================================
  {
    path: "stores/epicStore.ts",
    displayOrder: 15,
    role: "État global du module Epic",
    responsibilities: [
      "Stocker la liste des epics (pour un projet donné)",
      "setInitialData, applyReorder, rollbackReorder, moveUp, moveDown, clear",
      "Gérer les opérations de réorganisation optimiste",
    ],
    fonctionnement: "Store Zustand.",
    useby: ["features/epic/components/EpicPage.tsx"],
    props: ["Aucune"],
    imports: ["create (zustand)", "Epic (type)"],
    exports: ["useEpicStore"],
    sideEffects: [],
    status: "to-dev",
    type: "store",
  },

  // ============================================================
  // 6. TYPES, VALIDATION, MAPPER, CONSTANTES
  // ============================================================
  {
    path: "features/epic/epic.types.ts",
    displayOrder: 16,
    role: "Typage métier",
    responsibilities: ["Epic (DTO)", "EpicFormValues", "EpicFilters"],
    fonctionnement: "Interfaces TypeScript pures.",
    useby: ["features/epic/*", "stores/epicStore.ts", "actions/epic/*"],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["Epic", "EpicFormValues", "EpicFilters"],
    sideEffects: [],
    status: "to-dev",
    type: "types",
  },
  {
    path: "lib/validation/epic.ts",
    displayOrder: 17,
    role: "Schémas Zod",
    responsibilities: [
      "CreateEpicSchema : name (min1), slug (regex), description optionnel, category (enum ou string avec validation), parentId (optionnel, doit exister et ne pas être soi-même), isActive (boolean)",
      "UpdateEpicSchema : CreateEpicSchema.partial()",
    ],
    fonctionnement: "Exporte les schémas.",
    useby: [
      "features/epic/components/EpicForm.tsx",
      "actions/epic/createEpic.ts",
      "actions/epic/updateEpic.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)"],
    exports: ["CreateEpicSchema", "UpdateEpicSchema"],
    sideEffects: [],
    status: "to-dev",
    note: "La validation du parent peut nécessiter une vérification asynchrone (existence, non-cycle).",
    type: "validation",
  },
  {
    path: "features/epic/epic.mapper.ts",
    displayOrder: 18,
    role: "Transformation de données",
    responsibilities: [
      "toDto(prismaEpic): Epic — inclut le nom du parent pour l'affichage",
      "toForm(epic): EpicFormValues",
      "fromForm(values, projectId, creatorId): input Prisma",
    ],
    fonctionnement: "Fonctions de mapping pures.",
    useby: [
      "actions/epic/getEpics.ts",
      "actions/epic/createEpic.ts",
      "features/epic/components/EpicDialog.tsx",
    ],
    props: ["Aucune"],
    imports: ["Epic (type Prisma)", "Epic, EpicFormValues (DTO types)"],
    exports: ["epicMapper"],
    sideEffects: [],
    status: "to-dev",
    note: "fromForm doit générer le slug via slugify et gérer le parentId.",
    type: "mapper",
  },
  {
    path: "features/epic/epic.constants.ts",
    displayOrder: 19,
    role: "Constantes du module",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "DEFAULT_SORT = 'displayOrder'",
      "EPIC_CATEGORIES = ['Backend', 'Frontend', 'Design', 'DevOps', 'QA', 'Documentation', 'Autre']",
      "EPIC_CATEGORY_COLORS = { ... }",
    ],
    fonctionnement: "Exporte des valeurs statiques.",
    useby: ["features/epic/components/EpicPage.tsx", "stores/epicStore.ts"],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: [
      "DEFAULT_VIEW",
      "DEFAULT_SORT",
      "EPIC_CATEGORIES",
      "EPIC_CATEGORY_COLORS",
    ],
    sideEffects: [],
    status: "to-dev",
    type: "constants",
  },

  // ============================================================
  // 7. COMPOSANTS GÉNÉRIQUES (déjà existants, mais cités ici pour référence)
  // ============================================================
  {
    path: "components/crud/CrudToolbar.tsx",
    displayOrder: 20,
    role: "Barre d'outils CRUD générique avec sélecteur de vue (table/card/kanban/tree)",
    responsibilities: [
      "Recherche (SearchInput)",
      "Bouton Créer",
      "Changement de vue (ViewSelector)",
      "Refresh",
    ],
    fonctionnement:
      "Reçoit view et onViewChange pour basculer entre les modes d'affichage.",
    useby: ["features/epic/components/EpicPage.tsx"],
    props: [
      "searchValue: string",
      "onSearch: (value: string) => void",
      "onCreate: () => void",
      "view: ViewType",
      "onViewChange: (view: ViewType) => void",
      "onRefresh: () => void",
    ],
    imports: ["SearchInput", "ViewSelector", "Button"],
    sideEffects: [],
    exports: ["CrudToolbar"],
    status: "done",
    note: "Déjà existant – ne pas recréer.",
    type: "generic",
  },
  {
    path: "components/crud/CrudTable.tsx",
    displayOrder: 21,
    role: "Tableau CRUD générique avec réorganisation optionnelle (DnD) et gestion de vues alternatives (table, card, kanban, tree)",
    responsibilities: [
      "Rendre la vue selon la prop `view` : table (DataTable), card (CardGrid), kanban (KanbanBoard), tree (TreeView)",
      "Injecter la colonne actions (CrudActions)",
      "Gérer loading / empty states",
      "DnD pour la vue 'table' seulement (ou toutes si implémenté)",
    ],
    fonctionnement:
      "Wrapper conditionnel. Si view est 'table', active le DnD et rend DataTable. Sinon, rend le composant correspondant (CardGrid, KanbanBoard, TreeView) sans DnD.",
    useby: ["features/epic/components/EpicPage.tsx"],
    props: [
      "data: Epic[]",
      "columns: ColumnDef<Epic>[]",
      "loading: boolean",
      "rowKey: string",
      "onEdit: (row: Epic) => void",
      "onDelete: (row: Epic) => void",
      "onOpen?: (row: Epic) => void",
      "onReorder?: (newData: Epic[]) => void",
      "onMoveUp?: (row: Epic) => void",
      "onMoveDown?: (row: Epic) => void",
      "view: ViewType",
    ],
    imports: [
      "DataTable",
      "CrudActions",
      "CrudEmpty",
      "CrudLoading",
      "DndContext, SortableContext, useSortable, arrayMove",
      "CardGrid",
      "KanbanBoard",
      "TreeView",
    ],
    sideEffects: [],
    exports: ["CrudTable"],
    status: "to-dev",
    note: "Les vues card, kanban et tree sont optionnelles ; si non implémentées, on peut se rabattre sur table.",
    type: "generic",
  },
  {
    path: "components/crud/CardGrid.tsx",
    displayOrder: 22,
    role: "Vue cartes (Grid) générique",
    responsibilities: [
      "Afficher les données sous forme de cartes dans une grille responsive",
      "Chaque carte affiche les informations principales",
    ],
    fonctionnement: "Composant UI pur, reçoit data et un renderItem optionnel.",
    useby: ["components/crud/CrudTable.tsx"],
    props: ["data: any[]", "renderItem?: (item: any) => React.ReactNode"],
    imports: ["Card (ui)"],
    sideEffects: [],
    exports: ["CardGrid"],
    status: "to-dev",
    type: "generic",
  },
  {
    path: "components/crud/KanbanBoard.tsx",
    displayOrder: 23,
    role: "Vue Kanban générique (colonnes par catégorie)",
    responsibilities: [
      "Regrouper les données par catégorie (ou autre clé)",
      "Permettre le drag & drop entre colonnes pour changer la catégorie",
    ],
    fonctionnement: "Utilise dnd-kit pour le déplacement entre colonnes.",
    useby: ["components/crud/CrudTable.tsx"],
    props: [
      "data: any[]",
      "groupBy: string",
      "onMove?: (item: any, newCategory: string) => void",
    ],
    imports: ["DndContext, useSensor", "dnd-kit"],
    sideEffects: [],
    exports: ["KanbanBoard"],
    status: "to-dev",
    type: "generic",
  },
  {
    path: "components/crud/TreeView.tsx",
    displayOrder: 24,
    role: "Vue arborescente (hiérarchique) générique",
    responsibilities: [
      "Afficher les données sous forme de nœuds parent/enfant (utilisant parentId)",
      "Permettre l'expansion/réduction des branches",
    ],
    fonctionnement: "Utilise un état local pour gérer l'expansion.",
    useby: ["components/crud/CrudTable.tsx"],
    props: [
      "data: any[]",
      "childrenKey?: string",
      "renderItem?: (item: any) => React.ReactNode",
    ],
    imports: ["ChevronRight, ChevronDown (lucide-react)"],
    sideEffects: [],
    exports: ["TreeView"],
    status: "to-dev",
    type: "generic",
  },
];
