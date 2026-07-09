//@/app/dev/devGalleryInfoData.ts

/*
model Gallery {
  id          String  @id @default(cuid())
  name        String
  description String?
  slug        String

  coverImage String?

  visibility GalleryVisibility @default(PRIVATE)

  displayOrder Int @default(0)

  userId String

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  items GalleryItem[]

  @@unique([userId, slug])
  @@index([userId])
  @@map("galleries")
}
*/

export type WorkSpace = {
  id: string;
  name: string;
  slug: string;
  displayOrder: number;
  description?: string;
  logo?: string;
  isActive: Boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
  user: string;
};

export type FileEntry = {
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
  note: string;
};

export const files: FileEntry[] = [
  // ============================================================
  // 1. COUCHE NEXT.JS (Pages)
  // ============================================================
  {
    path: "app/workspaces/page.tsx",
    displayOrder: 1,
    role: "Page principale SSR des workspaces",
    responsibilities: [
      "Charger les données initiales via Server Action getWorkspaces",
      "Passer initialWorkspaces à WorkspacePage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module workspaces. Ne contient aucune logique métier, uniquement le fetch initial.",
    useby: ["Navigation principale (menu app)"],
    imports: ["getWorkspaces (action)", "WorkspacePage"],
    sideEffects: [],
    exports: ["default"],
    status: "to-dev",
    note: "",
    type: "page",
  },

  // ============================================================
  // 2. COMPOSANTS SPÉCIFIQUES (features/workspace/components/)
  // ============================================================
  {
    path: "components/workSpace/WorkSpacePage.tsx",
    displayOrder: 2,
    role: "Conteneur principal et orchestrateur de la page Workspace",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer WorkspaceHeader, CrudToolbar, CrudTable, WorkspaceDialog, WorkspaceDeleteDialog",
      "Gérer les états locaux des dialogues : { mode: 'create'|'edit', open: boolean, target: Workspace|null }",
      "Construire les colonnes via WorkspaceColumns et les passer à CrudTable",
      "Fournir rowKey='id' et onReorder à CrudTable : onReorder appelle store.reorderWorkspaces(newOrder) (optimistic update) puis store.commitReorder() ; en cas d'échec, le store gère lui-même le rollback",
      "Fournir search/view state à CrudToolbar (état local ou store, à toi de choisir — recommandation : local)",
    ],
    fonctionnement:
      "Composant client. Reçoit initialWorkspaces en props. Utilise useWorkspaceStore pour lire/écrire la liste. N'importe PLUS WorkspaceToolbar, WorkspaceTable ni WorkspaceCreateDialog (supprimés) : utilise CrudToolbar et CrudTable directement (avec rowKey + onReorder pour activer le DnD intégré), et WorkspaceDialog en mode create/edit.",
    useby: ["app/workspaces/page.tsx"],
    props: ["initialWorkspaces: Workspace[]"],
    imports: [
      "useWorkspaceStore",
      "WorkspaceHeader",
      "CrudToolbar",
      "CrudTable",
      "WorkspaceColumns",
      "WorkspaceDialog",
      "WorkspaceDeleteDialog",
      "useState",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Retirer les imports de WorkspaceToolbar / WorkspaceTable / WorkspaceCreateDialog s'ils existent encore dans le code actuel. onReorder passé à CrudTable doit déclencher reorderWorkspaces + commitReorder du store, pas appeler directement l'action serveur.",
    type: "component",
  },
  {
    path: "components/workSpace/WorkspaceHeader.tsx",
    displayOrder: 3,
    role: "En-tête informatif",
    responsibilities: ["Afficher le titre, la description et le compteur"],
    fonctionnement:
      "Composant UI pur, sans état. Reçoit le nombre de workspaces en props.",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: ["count: number"],
    imports: ["Building2 (lucide-react)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/workSpace/WorkspaceColumns.tsx",
    displayOrder: 4,
    role: "Définition des colonnes de données du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, nom, slug, statut (badge actif/inactif), date de création",
      "NE PAS définir la colonne actions (edit/delete) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement:
      "Fonction pure getWorkspaceColumns() qui retourne ColumnDef<Workspace>[]. N'a besoin d'aucun callback en paramètre puisque les actions sont gérées par CrudTable.",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: ["Aucune (fonction sans paramètre)"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "Retirer onEdit/onDelete des props et l'import de WorkspaceActions : ces responsabilités sont désormais portées par CrudTable + CrudActions.",
    type: "component",
  },
  {
    path: "components/workSpace/WorkspaceForm.tsx",
    displayOrder: 5,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs (nom, slug, actif)",
      "Valider avec Zod (CreateWorkspaceSchema ou UpdateWorkspaceSchema selon le mode)",
      "Gérer l'état loading pendant la soumission",
    ],
    fonctionnement:
      "Utilise React Hook Form + zodResolver. Reçoit defaultValues (vide en create, pré-rempli en edit via workspace.mapper.toForm) et un onSubmit fourni par WorkspaceDialog.",
    useby: ["features/workspace/components/WorkspaceDialog.tsx"],
    props: [
      "defaultValues?: Partial<WorkspaceFormValues>",
      "onSubmit: (data: WorkspaceFormValues) => Promise<void>",
      "loading?: boolean",
    ],
    imports: [
      "useForm (react-hook-form)",
      "zodResolver",
      "CreateWorkspaceSchema",
      "Input, Switch, Button (ui)",
      "Loader2 (lucide-react)",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/workSpace/WorkspaceDialog.tsx",
    displayOrder: 6,
    role: "Dialogue unique de création ET de modification d'un workspace",
    responsibilities: [
      "Gérer l'ouverture et la fermeture du dialogue",
      "Afficher WorkspaceForm avec les bonnes valeurs par défaut selon le mode",
      "En mode 'create' : formulaire vide, appelle createWorkspaceAction",
      "En mode 'edit' : pré-remplir via workspace.mapper.toForm(workspace), appelle updateWorkspaceAction",
      "Afficher les notifications de succès ou d'erreur (useToast)",
      "Appeler onSuccess() pour rafraîchir le store après validation",
    ],
    fonctionnement:
      "Composant contrôlé unique (remplace l'ancien WorkspaceCreateDialog, supprimé). Le choix create/update se fait uniquement sur la prop `mode`, jamais par duplication de composant.",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "workspace?: Workspace | null  // requis si mode='edit'",
      "onSuccess: () => void",
    ],
    imports: [
      "CrudFormDialog",
      "WorkspaceForm",
      "createWorkspaceAction",
      "updateWorkspaceAction",
      "workspace.mapper (toForm)",
      "useToast",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "/components/workSpace/WorkspaceDeleteDialog.tsx",
    displayOrder: 7,
    role: "Confirmation de suppression",
    responsibilities: [
      "Afficher un message de confirmation avec le nom du workspace ciblé",
      "Appeler deleteWorkspaceAction au clic sur Confirmer",
      "Afficher les notifications de succès ou d'erreur",
    ],
    fonctionnement:
      "Utilise ConfirmDialog (générique). Au confirm, appelle deleteWorkspaceAction(workspace.id) puis onSuccess().",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "workspace: Workspace | null",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteWorkspaceAction", "useToast"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },

  // ============================================================
  // 3. SERVER (features/workspace/server/)
  // ============================================================
  {
    path: "features/workspace/data/queries.ts",
    displayOrder: 8,
    role: "Requêtes Prisma (lecture)",
    responsibilities: [
      "getWorkspacesByUser(userId): Promise<Workspace[]> — triés par `order` ASC",
      "getWorkspaceById(id, userId): Promise<Workspace | null> — vérifie l'appartenance",
    ],
    fonctionnement:
      "Appels directs prisma.workspace.findMany / findFirst. Aucune vérification d'auth ici       (déléguée à la couche action) mais le filtre userId est TOUJOURS appliqué dans la requête elle-même, pas seulement dans l'action.",
    useby: ["actions/workspace/getWorkspaces.ts"],
    props: ["Aucune (fonctions)"],
    imports: [
      "import prisma from @/lib/prisma;",
      "Type Prisma direct : import type {******} from @/lib/generated/prisma/client;",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "Le user ne peut voir que ses workspaces : filtre where: { userId } obligatoire dans chaque requête.",
    type: "server",
  },
  {
    path: "features/workspace/data/mutations.ts",
    displayOrder: 9,
    role: "Mutations Prisma (écriture)",
    responsibilities: [
      "createWorkspace(data, userId)",
      "updateWorkspace(id, userId, data)",
      "deleteWorkspace(id, userId)",
      "reorderWorkspaces(userId, orderedIds: string[]) -> transaction prisma.$transaction",
    ],
    fonctionnement:
      "Fonctions pures côté Prisma, sans auth() ni revalidatePath (ces responsabilités restent dans actions/). Chaque fonction reçoit userId explicitement et l'inclut dans son `where` pour empêcher la modification du workspace d'un autre utilisateur.",
    useby: [
      "actions/workspace/createWorkspace.ts",
      "actions/workspace/updateWorkspace.ts",
      "actions/workspace/deleteWorkspace.ts",
      "actions/workspace/reorderWorkspaces.ts",
    ],
    props: ["Aucune (fonctions)"],
    imports: [
      "import prisma from @/lib/prisma;",
      "Type Prisma direct : import type {******} from @/lib/generated/prisma/client;",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: " Séparation justifiée je veux réutiliser ces mutations hors Server Action (script de seed, job cron, test unitaire sans mocker auth()). Si aucun de ces cas n'est prévu, tu peux fusionner ce fichier directement dans actions/workspace/*.ts — À TRANCHER PAR TOI, pas une hallucination de ma part.",
    type: "server",
  },

  // ============================================================
  // 4. SERVER ACTIONS (actions/workspace/)
  // ============================================================
  {
    path: "actions/workspace/getWorkspaces.ts",
    displayOrder: 10,
    role: "Récupérer la liste (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth()",
      "Appeler queries.getWorkspacesByUser(session.user.id)",
      "Mapper les résultats Prisma en DTO via workspace.mapper.toDto",
    ],
    fonctionnement:
      "Server Action. Retourne Workspace[] (DTO) de l'utilisateur connecté, ou throw/redirect si non authentifié.",
    useby: ["app/workspaces/page.tsx", "stores/workspaceStore.ts (refresh)"],
    props: ["Aucune"],
    imports: [
      "import { auth } from @/lib/auth/auth;",
      "getWorkspacesByUser (queries)",
      "workspace.mapper (toDto)",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/workspace/createWorkspace.ts",
    displayOrder: 11,
    role: "Créer un workspace",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider les données avec CreateWorkspaceSchema (Zod)",
      "Appeler mutations.createWorkspace",
      "revalidatePath('/workspaces')",
    ],
    fonctionnement:
      "Server Action. Reçoit un objet WorkspaceFormValues déjà validé côté form (RHF+Zod), revalide côté serveur avec le même schéma. Retourne { success: boolean; data?: Workspace; error?: string }.",
    useby: [
      "features/workspace/components/WorkspaceDialog.tsx (mode='create')",
    ],
    props: ["data: WorkspaceFormValues"],
    imports: [
      "auth",
      "CreateWorkspaceSchema",
      "createWorkspace (mutation)",
      "revalidatePath",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "Format de retour { success, data?, error? } à confirmer/uniformiser sur les 4 actions du module.",
    type: "action",
  },
  {
    path: "actions/workspace/updateWorkspace.ts",
    displayOrder: 12,
    role: "Modifier un workspace",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier que l'utilisateur est bien propriétaire (via userId dans la mutation)",
      "Valider les données avec UpdateWorkspaceSchema",
      "Appeler mutations.updateWorkspace",
      "revalidatePath('/workspaces')",
    ],
    fonctionnement:
      "Server Action. Reçoit id + données partielles. Retourne { success, data?, error? }.",
    useby: ["features/workspace/components/WorkspaceDialog.tsx (mode='edit')"],
    props: ["id: string", "data: Partial<WorkspaceFormValues>"],
    imports: [
      "auth",
      "UpdateWorkspaceSchema",
      "updateWorkspace (mutation)",
      "import { workspaceMapper } from @/features/workspace/workspace.mapper;",
      "revalidatePath",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/workspace/deleteWorkspace.ts",
    displayOrder: 13,
    role: "Supprimer un workspace",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier la propriété (via userId dans la mutation)",
      "Appeler mutations.deleteWorkspace",
      "revalidatePath('/workspaces')",
    ],
    fonctionnement:
      "Server Action. Supprime par ID. Retourne { success, error? }.",
    useby: ["features/workspace/components/WorkspaceDeleteDialog.tsx"],
    props: ["id: string"],
    imports: ["auth", "deleteWorkspace (mutation)", "revalidatePath"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "Hard delete ou soft delete (champ deletedAt) ? À confirmer — impacte le schéma Prisma et la requête getWorkspacesByUser.",
    type: "action",
  },
  {
    path: "actions/workspace/reorderWorkspaces.ts",
    displayOrder: 14,
    role: "Persister le nouvel ordre",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderWorkspaces(userId, orderedIds)",
      "revalidatePath('/workspaces')",
    ],
    fonctionnement:
      "Server Action. Reçoit un tableau d'IDs ordonnés. Exécute la transaction Prisma.",
    useby: ["stores/workspaceStore.ts (commitReorder)"],
    props: ["orderedIds: string[]"],
    imports: ["auth", "reorderWorkspaces (mutation)", "revalidatePath"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },

  // ============================================================
  // 5. STORE (stores/workspaceStore.ts)
  // ============================================================
  {
    path: "stores/workspaceStore.ts",
    displayOrder: 15,
    role: "État global du module Workspace",
    responsibilities: [
      "Stocker la liste des workspaces",
      "setInitialData(workspaces) : hydratation depuis le SSR",
      "refresh() : recharge via getWorkspaces (action)",
      "reorderWorkspaces(newOrder) : optimistic update avec snapshot",
      "rollbackReorder() : restaure le snapshot si l'action serveur échoue",
      "commitReorder() : appelle actions/reorderWorkspaces puis vide le snapshot",
      "clear() : reset du store (ex: logout)",
    ],
    fonctionnement:
      "Store Zustand. Le snapshot est stocké en mémoire (pas persisté) pour permettre le rollback synchrone en cas d'échec de la Server Action.",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: ["Aucune"],
    imports: [
      "create (zustand)",
      "Workspace (type)",
      "getWorkspaces (action)",
      "reorderWorkspaces (action)",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "store",
  },

  // ============================================================
  // 6. VALIDATION & TYPES
  // ============================================================
  {
    path: "lib/validation/workspace.ts",
    displayOrder: 16,
    role: "Schémas Zod",
    responsibilities: [
      "CreateWorkspaceSchema : name (string, min 1), slug (string, regex slug), active (boolean, default true)",
      "UpdateWorkspaceSchema : CreateWorkspaceSchema.partial()",
    ],
    fonctionnement:
      "Exporte les schémas utilisés à la fois côté client (WorkspaceForm + zodResolver) et côté serveur (actions).",
    useby: [
      "features/workspace/components/WorkspaceForm.tsx",
      "actions/workspace/createWorkspace.ts",
      "actions/workspace/updateWorkspace.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "Génération du slug : automatique depuis `name` (slugify) ou saisi manuellement ? Impacte le schéma (regex + unicité) et le formulaire.",
    type: "validation",
  },
  {
    path: "features/workspace/workspace.types.ts",
    displayOrder: 17,
    role: "Typage métier",
    responsibilities: [
      "Workspace (DTO) : { id, name, slug, active, order, createdAt, updatedAt }",
      "WorkspaceFormValues : { name, slug, active }",
      "WorkspaceFilters : { search?: string; view?: 'table' | 'card' }",
    ],
    fonctionnement:
      "Interfaces TypeScript pures, sans dépendance à Prisma (découplage voulu).",
    useby: [
      "features/workspace/workspace.mapper.ts",
      "stores/workspaceStore.ts",
      "features/workspace/components/*",
      "actions/workspace/*",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "validation",
  },
  {
    path: "features/workspace/workspace.mapper.ts",
    displayOrder: 18,
    role: "Transformation de données",
    responsibilities: [
      "toDto(prismaWorkspace): Workspace — Prisma -> UI",
      "toForm(workspace): WorkspaceFormValues — Workspace -> valeurs par défaut du formulaire",
      "fromForm(values): CreateWorkspaceInput — formulaire -> input Prisma",
    ],
    fonctionnement:
      "Fonctions de mapping pures pour découpler le modèle Prisma du DTO exposé au front.",
    useby: [
      "actions/workspace/getWorkspaces.ts",
      "features/workspace/components/WorkspaceDialog.tsx",
    ],
    props: ["Aucune"],
    imports: [
      "Workspace (prisma type)",
      "Workspace, WorkspaceFormValues (DTO types)",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "validation",
  },
  {
    path: "features/workspace/workspace.constants.ts",
    displayOrder: 19,
    role: "Constantes du module",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "DEFAULT_SORT = 'order'",
      "PAGE_SIZE = 20 (si pagination future)",
    ],
    fonctionnement:
      "Exporte des valeurs statiques réutilisées dans WorkspacePage et le store.",
    useby: [
      "features/workspace/components/WorkspacePage.tsx",
      "stores/workspaceStore.ts",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "validation",
  },

  // ============================================================
  // 7. COMPOSANTS GÉNÉRIQUES
  // ============================================================
  {
    path: "components/crud/CrudToolbar.tsx",
    displayOrder: 20,
    role: "Barre d'outils générique",
    responsibilities: [
      "Recherche (SearchInput)",
      "Bouton Créer",
      "Changement de vue (ViewSelector)",
      "Refresh",
    ],
    fonctionnement:
      "Reçoit des callbacks. Ne connaît aucun modèle métier. UI pure. Utilisée directement par WorkspacePage (remplace l'ancien WorkspaceToolbar).",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: [
      "searchValue: string",
      "onSearch: (value: string) => void",
      "onCreate: () => void",
      "view: 'table' | 'card'",
      "onViewChange: (view: 'table' | 'card') => void",
      "onRefresh: () => void",
    ],
    imports: ["SearchInput", "ViewSelector", "Button"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "generic",
  },
  {
    path: "components/crud/CrudTable.tsx",
    displayOrder: 21,
    role: "Tableau CRUD générique avec réorganisation optionnelle",
    responsibilities: [
      "Afficher DataTable avec les colonnes reçues",
      "Gérer loading / empty states",
      "Injecter dynamiquement la colonne actions via CrudActions (edit/delete/open)",
      "Si onReorder est fourni : envelopper les lignes dans DndContext + SortableContext (dnd-kit)",
      "Sur onDragEnd : calculer le nouvel ordre avec arrayMove et appeler onReorder(newData)",
    ],
    fonctionnement:
      "Wrapper de DataTable. Le DnD est conditionnel : si `onReorder` n'est pas fourni, CrudTable rend une table statique sans DndContext (comportement inchangé pour les modules sans réorganisation). Si `onReorder` est fourni, CrudTable gère lui-même DndContext/SortableContext/useSensor et appelle onReorder à chaque drop. `rowKey` est toujours obligatoire (que onReorder soit fourni ou non), pour garder une signature stable et éviter une branche conditionnelle sur sa présence. La colonne contenant DragHandle doit être définie par les columns reçues (ex: WorkspaceColumns) — CrudTable ne l'injecte pas, il fournit seulement le contexte DnD.",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: [
      "data: Workspace[]",
      "columns: ColumnDef<Workspace>[]",
      "loading: boolean",
      "rowKey: string  // toujours obligatoire, ex: 'id'",
      "onEdit: (row: Workspace) => void",
      "onDelete: (row: Workspace) => void",
      "onOpen?: (row: Workspace) => void  // optionnel, non utilisé pour Workspace (pas de page de détail)",
      "onReorder?: (newData: Workspace[]) => void  // optionnel : active le DnD si fourni",
    ],
    imports: [
      "DataTable",
      "CrudActions",
      "CrudEmpty",
      "CrudLoading",
      "DndContext (dnd-kit)",
      "SortableContext (dnd-kit)",
      "useSensor, useSensors, PointerSensor (dnd-kit)",
      "arrayMove (dnd-kit/sortable)",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "SortableTable.tsx a été supprimé (aucun autre consommateur) : sa logique DnD est désormais entièrement portée par CrudTable.",
    type: "generic",
  },
  {
    path: "components/crud/CrudActions.tsx",
    displayOrder: 22,
    role: "Boutons d'action génériques",
    responsibilities: [
      "Afficher Edit, Delete, Open (si fourni), Duplicate (si fourni)",
    ],
    fonctionnement:
      "Reçoit des callbacks optionnels et n'affiche que les boutons correspondants. UI pure. Rendue par CrudTable, jamais appelée directement par le module Workspace.",
    useby: ["components/crud/CrudTable.tsx"],
    props: [
      "onEdit?: () => void",
      "onDelete?: () => void",
      "onOpen?: () => void",
      "onDuplicate?: () => void",
    ],
    imports: ["Button", "Pencil, Trash2, ExternalLink, Copy (lucide-react)"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "generic",
  },
  {
    path: "components/crud/CrudFormDialog.tsx",
    displayOrder: 23,
    role: "Dialogue générique pour formulaire",
    responsibilities: [
      "Afficher une modal",
      "Contenir le formulaire (children)",
      "Gérer submit/cancel",
    ],
    fonctionnement:
      "Wrapper de Dialog. Reçoit children (le formulaire métier, ex: WorkspaceForm) et onSubmit.",
    useby: ["features/workspace/components/WorkspaceDialog.tsx"],
    props: [
      "open: boolean",
      "title: string",
      "loading: boolean",
      "onClose: () => void",
      "onSubmit: (data: unknown) => void",
      "children: ReactNode",
    ],
    imports: ["Dialog", "Button"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "generic",
  },
  {
    path: "components/dialog/ConfirmDialog.tsx",
    displayOrder: 24,
    role: "Dialogue de confirmation générique",
    responsibilities: ["Afficher un message et des boutons Confirmer/Annuler"],
    fonctionnement: "Modal contrôlé. Reçoit onConfirm et onClose.",
    useby: ["features/workspace/components/WorkspaceDeleteDialog.tsx"],
    props: [
      "open: boolean",
      "title: string",
      "description?: string",
      "confirmLabel?: string",
      "loading?: boolean",
      "onConfirm: () => void",
      "onClose: () => void",
    ],
    imports: ["Dialog", "Button"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "generic",
  },
  {
    path: "components/table/DataTable.tsx",
    displayOrder: 25,
    role: "Moteur de rendu de tableau (TanStack)",
    responsibilities: [
      "Rendre les colonnes",
      "Gérer la sélection",
      "Gérer le tri externe",
    ],
    fonctionnement: "Utilise useReactTable. Ne connaît pas le métier.",
    useby: ["components/crud/CrudTable.tsx"],
    props: [
      "data: any[]",
      "columns: ColumnDef[]",
      "loading: boolean",
      "onRowClick?: (row: any) => void",
      "rowSelection?: boolean",
    ],
    imports: ["useReactTable (tanstack)", "Table UI primitives"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "generic",
  },
  {
    path: "components/crud/DragHandle.tsx",
    displayOrder: 26,
    role: "Poignée de glissement",
    responsibilities: ["Afficher une icône 'hamburger'", "Déclencher le drag"],
    fonctionnement:
      "Utilise useSortable de dnd-kit. Utilisé comme cellule dans WorkspaceColumns.",
    useby: ["features/workspace/components/WorkspaceColumns.tsx"],
    props: ["id: string"],
    imports: ["useSortable (dnd-kit)", "GripVertical (lucide-react)"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "generic",
  },
  {
    path: "components/crud/SearchInput.tsx",
    displayOrder: 27,
    role: "Champ de recherche avec debounce",
    responsibilities: [
      "Contrôler la valeur",
      "Débouncer 300ms",
      "Remonter la valeur au parent",
    ],
    fonctionnement: "Input contrôlé avec useEffect + setTimeout.",
    useby: ["components/crud/CrudToolbar.tsx"],
    props: [
      "value: string",
      "onChange: (value: string) => void",
      "placeholder?: string",
    ],
    imports: ["Input", "useEffect", "useState"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "generic",
  },
  {
    path: "components/crud/ViewSelector.tsx",
    displayOrder: 28,
    role: "Switch d'affichage (table / cards / kanban)",
    responsibilities: ["Afficher des boutons de toggle", "Appeler onChange"],
    fonctionnement: "Utilise ToggleGroup (shadcn/ui).",
    useby: ["components/crud/CrudToolbar.tsx"],
    props: [
      "value: 'table' | 'card' | 'kanban'",
      "onChange: (value: 'table' | 'card' | 'kanban') => void",
    ],
    imports: ["ToggleGroup", "LayoutGrid, List, Kanban (lucide-react)"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "generic",
  },
  {
    path: "components/crud/CrudLoading.tsx",
    displayOrder: 29,
    role: "Skeleton de chargement",
    responsibilities: ["Afficher un nombre de lignes en skeleton"],
    fonctionnement: "Utilise Skeleton (shadcn/ui). Reçoit rows en props.",
    useby: ["components/crud/CrudTable.tsx"],
    props: ["rows?: number"],
    imports: ["Skeleton"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "generic",
  },
  {
    path: "components/crud/CrudEmpty.tsx",
    displayOrder: 30,
    role: "État vide",
    responsibilities: [
      "Afficher un message 'aucune donnée'",
      "Bouton créer optionnel",
    ],
    fonctionnement: "UI statique. Reçoit onCreate.",
    useby: ["components/crud/CrudTable.tsx"],
    props: ["title?: string", "description?: string", "onCreate?: () => void"],
    imports: ["Button", "FileText (lucide-react)"],
    exports: [""],

    sideEffects: [],
    status: "dev",
    note: "",
    type: "generic",
  },

  // //@/lib/utils/slugify.ts donne

  // // //@/lib/prisma.ts  donne
];
