//@/app/dev/Artefact/DevArtefactInfoData.ts

/*
model Artefact {
  id           String       @id @default(cuid())
  name         String
  displayOrder Int          @default(0)
  description  String?
  slug         String
  path         String
  type         ArtifactType
  role         String
  functioning  String
  imports      String[]
  exports      String[]
  props        Json?
  usedBy       String[]
  notes        String?
  projectId    String
  creatorId    String
  isActive     Boolean      @default(true)
  createdAt    DateTime     @default(now())
  updatedAt    DateTime     @updatedAt

  project         Project          @relation(fields: [projectId], references: [id], onDelete: Cascade)
  creator         User             @relation(fields: [creatorId], references: [id])
  files           File[]
  sprintArtefacts SprintArtefact[]

  @@unique([projectId, slug])
  @@index([projectId])
  @@index([type])
}

*/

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
  // 8. MODULE ARTEFACT (CRUD)
  // ============================================================

  // 8.1. Page Next.js
  {
    path: "app/artefacts/page.tsx",
    displayOrder: 50,
    role: "Page principale SSR des artefacts",
    responsibilities: [
      "Charger les données initiales via Server Action getArtefacts",
      "Passer initialArtefacts à ArtefactPage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module artefacts.",
    useby: ["Navigation principale (menu app)"],
    imports: ["getArtefacts (action)", "ArtefactPage"],
    sideEffects: [],
    exports: ["default"],
    status: "to-dev",
    note: "",
    type: "page",
  },

  // 8.2. Composants métier
  {
    path: "components/artefact/ArtefactPage.tsx",
    displayOrder: 51,
    role: "Conteneur principal et orchestrateur de la page Artefact",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer ArtefactHeader, CrudToolbar, CrudTable, ArtefactDialog, ArtefactDeleteDialog",
      "Gérer les états locaux des dialogues : { mode: 'create'|'edit', open: boolean, target: Artefact|null }",
      "Construire les colonnes via ArtefactColumns et les passer à CrudTable",
      "Fournir rowKey='id' et onReorder à CrudTable (DnD) : onReorder appelle store.reorderArtefacts puis store.commitReorder()",
      "Fournir search/view state à CrudToolbar (état local)",
      "Gérer le filtrage par projet (via paramètre d'URL ou sélecteur)",
    ],
    fonctionnement:
      "Composant client. Reçoit initialArtefacts en props. Utilise useArtefactStore.",
    useby: ["app/artefacts/page.tsx"],
    props: ["initialArtefacts: Artefact[]"],
    imports: [
      "useArtefactStore",
      "ArtefactHeader",
      "CrudToolbar",
      "CrudTable",
      "ArtefactColumns",
      "ArtefactDialog",
      "ArtefactDeleteDialog",
      "useState",
      "useSearchParams",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Le filtrage par projet peut être géré via un paramètre d'URL ou un sélecteur dans CrudToolbar.",
    type: "component",
  },
  {
    path: "components/artefact/ArtefactHeader.tsx",
    displayOrder: 52,
    role: "En-tête informatif",
    responsibilities: [
      "Afficher le titre, la description et le compteur d'artefacts",
    ],
    fonctionnement: "Composant UI pur, sans état.",
    useby: ["components/artefact/ArtefactPage.tsx"],
    props: ["count: number", "projectName?: string"],
    imports: ["Box (lucide-react)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/artefact/ArtefactColumns.tsx",
    displayOrder: 53,
    role: "Définition des colonnes de données du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, nom, type (badge), rôle, chemin, date de création",
      "NE PAS définir la colonne actions (edit/delete) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement:
      "Fonction pure getArtefactColumns() qui retourne ColumnDef<Artefact>[].",
    useby: ["components/artefact/ArtefactPage.tsx"],
    props: ["Aucune (fonction sans paramètre)"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
      "ArtifactType (enum)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/artefact/ArtefactForm.tsx",
    displayOrder: 54,
    role: "Formulaire création/modification d'un artefact",
    responsibilities: [
      "Gérer les champs : nom, slug, description, type, path, rôle, fonctionnement, imports (tags), exports (tags), props (JSON ou textarea), usedBy (tags), notes, projectId (selecteur)",
      "Valider avec Zod (CreateArtefactSchema ou UpdateArtefactSchema)",
      "Gérer l'état loading",
      "Récupérer la liste des projets via props",
    ],
    fonctionnement:
      "Utilise React Hook Form + zodResolver. Reçoit defaultValues et un onSubmit.",
    useby: ["components/artefact/ArtefactDialog.tsx"],
    props: [
      "defaultValues?: Partial<ArtefactFormValues>",
      "onSubmit: (data: ArtefactFormValues) => Promise<void>",
      "loading?: boolean",
      "projects: Project[]  // liste des projets disponibles",
    ],
    imports: [
      "useForm (react-hook-form)",
      "zodResolver",
      "CreateArtefactSchema",
      "Input, Textarea, Select, TagsInput, Button (ui)",
      "Loader2 (lucide-react)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Les champs imports/exports/usedBy sont gérés sous forme de tags (tableau de chaînes). Le champ props est un objet JSON (peut être une textarea avec validation JSON).",
    type: "component",
  },
  {
    path: "components/artefact/ArtefactDialog.tsx",
    displayOrder: 55,
    role: "Dialogue unique de création ET de modification d'un artefact",
    responsibilities: [
      "Gérer l'ouverture et la fermeture du dialogue",
      "Afficher ArtefactForm avec les bonnes valeurs par défaut",
      "En mode 'create' : formulaire vide, appelle createArtefactAction",
      "En mode 'edit' : pré-remplir via artefact.mapper.toForm(artefact), appelle updateArtefactAction",
      "Afficher les notifications de succès ou d'erreur (useToast)",
      "Appeler onSuccess() pour rafraîchir le store",
      "Charger les projets nécessaires (via props)",
    ],
    fonctionnement: "Composant contrôlé unique. Utilise CrudFormDialog.",
    useby: ["components/artefact/ArtefactPage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "artefact?: Artefact | null",
      "onSuccess: () => void",
      "projects: Project[]",
    ],
    imports: [
      "CrudFormDialog",
      "ArtefactForm",
      "createArtefactAction",
      "updateArtefactAction",
      "artefact.mapper (toForm)",
      "useToast",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/artefact/ArtefactDeleteDialog.tsx",
    displayOrder: 56,
    role: "Confirmation de suppression",
    responsibilities: [
      "Afficher un message de confirmation avec le nom de l'artefact ciblé",
      "Appeler deleteArtefactAction au clic sur Confirmer",
      "Afficher les notifications de succès ou d'erreur",
    ],
    fonctionnement: "Utilise ConfirmDialog (générique).",
    useby: ["components/artefact/ArtefactPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "artefact: Artefact | null",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteArtefactAction", "useToast"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },

  // 8.3. Server (features/artefact/data/)
  {
    path: "features/artefact/data/queries.ts",
    displayOrder: 57,
    role: "Requêtes Prisma (lecture) pour les artefacts",
    responsibilities: [
      "getArtefactsByUser(userId, filters?: { projectId?: string, type?: ArtifactType }): Promise<Artefact[]>",
      "getArtefactById(id, userId): Promise<Artefact | null>",
      "getArtefactsByProject(projectId, userId): Promise<Artefact[]>",
    ],
    fonctionnement:
      "Appels directs prisma.artefact.findMany / findFirst. Filtre userId (via creatorId) obligatoire.",
    useby: ["actions/artefact/getArtefacts.ts"],
    props: ["Aucune (fonctions)"],
    imports: [
      "import prisma from @/lib/prisma;",
      "import type { Artefact, ArtifactType } from @/lib/generated/prisma/client;",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "L'utilisateur ne peut accéder qu'aux artefacts qu'il a créés (ou partagés via projet ? à définir).",
    type: "server",
  },
  {
    path: "features/artefact/data/mutations.ts",
    displayOrder: 58,
    role: "Mutations Prisma (écriture) pour les artefacts",
    responsibilities: [
      "createArtefact(data, userId) — inclut les champs JSON (props)",
      "updateArtefact(id, userId, data) — met à jour les champs",
      "deleteArtefact(id, userId)",
      "reorderArtefacts(userId, orderedIds: string[]) -> transaction",
    ],
    fonctionnement: "Fonctions pures, sans auth() ni revalidatePath.",
    useby: [
      "actions/artefact/createArtefact.ts",
      "actions/artefact/updateArtefact.ts",
      "actions/artefact/deleteArtefact.ts",
      "actions/artefact/reorderArtefacts.ts",
    ],
    props: ["Aucune (fonctions)"],
    imports: [
      "import prisma from @/lib/prisma;",
      "import type { Artefact, Prisma } from @/lib/generated/prisma/client;",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Le champ props est de type Json (Prisma.JsonValue). Le mapper s'occupe de la sérialisation.",
    type: "server",
  },

  // 8.4. Server Actions (actions/artefact/)
  {
    path: "actions/artefact/getArtefacts.ts",
    displayOrder: 59,
    role: "Récupérer la liste des artefacts (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth()",
      "Appeler queries.getArtefactsByUser(session.user.id, filters)",
      "Mapper les résultats Prisma en DTO via artefact.mapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne Artefact[].",
    useby: ["app/artefacts/page.tsx", "stores/artefactStore.ts (refresh)"],
    props: ["filters?: { projectId?: string; type?: ArtifactType }"],
    imports: [
      "import { auth } from @/lib/auth/auth;",
      "getArtefactsByUser (queries)",
      "artefact.mapper (toDto)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/artefact/createArtefact.ts",
    displayOrder: 60,
    role: "Créer un artefact",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider les données avec CreateArtefactSchema (Zod)",
      "Appeler mutations.createArtefact",
      "revalidatePath('/artefacts')",
    ],
    fonctionnement: "Server Action. Retourne { success, data?, error? }.",
    useby: ["components/artefact/ArtefactDialog.tsx (mode='create')"],
    props: ["data: ArtefactFormValues"],
    imports: [
      "auth",
      "CreateArtefactSchema",
      "createArtefact (mutation)",
      "revalidatePath",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/artefact/updateArtefact.ts",
    displayOrder: 61,
    role: "Modifier un artefact",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier la propriété via userId",
      "Valider les données avec UpdateArtefactSchema",
      "Appeler mutations.updateArtefact",
      "revalidatePath('/artefacts')",
    ],
    fonctionnement: "Server Action. Retourne { success, data?, error? }.",
    useby: ["components/artefact/ArtefactDialog.tsx (mode='edit')"],
    props: ["id: string", "data: Partial<ArtefactFormValues>"],
    imports: [
      "auth",
      "UpdateArtefactSchema",
      "updateArtefact (mutation)",
      "artefact.mapper (toDto)",
      "revalidatePath",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/artefact/deleteArtefact.ts",
    displayOrder: 62,
    role: "Supprimer un artefact",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier la propriété via userId",
      "Appeler mutations.deleteArtefact",
      "revalidatePath('/artefacts')",
    ],
    fonctionnement: "Server Action. Retourne { success, error? }.",
    useby: ["components/artefact/ArtefactDeleteDialog.tsx"],
    props: ["id: string"],
    imports: ["auth", "deleteArtefact (mutation)", "revalidatePath"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Hard delete (cascade sur File et SprintArtefact ? À confirmer).",
    type: "action",
  },
  {
    path: "actions/artefact/reorderArtefacts.ts",
    displayOrder: 63,
    role: "Persister le nouvel ordre des artefacts",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderArtefacts(userId, orderedIds)",
      "revalidatePath('/artefacts')",
    ],
    fonctionnement: "Server Action. Reçoit un tableau d'IDs ordonnés.",
    useby: ["stores/artefactStore.ts (commitReorder)"],
    props: ["orderedIds: string[]"],
    imports: ["auth", "reorderArtefacts (mutation)", "revalidatePath"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },

  // 8.5. Store Zustand
  {
    path: "stores/artefactStore.ts",
    displayOrder: 64,
    role: "État global du module Artefact",
    responsibilities: [
      "Stocker la liste des artefacts",
      "setInitialData(artefacts) : hydratation SSR",
      "refresh() : recharge via getArtefacts",
      "reorderArtefacts(newOrder) : optimistic update avec snapshot",
      "rollbackReorder() : restaure le snapshot",
      "commitReorder() : appelle reorderArtefacts puis vide le snapshot",
      "clear() : reset du store",
      "Stocker les filtres actifs (projectId, type)",
    ],
    fonctionnement: "Store Zustand avec snapshot mémoire.",
    useby: ["components/artefact/ArtefactPage.tsx"],
    props: ["Aucune"],
    imports: [
      "create (zustand)",
      "Artefact (type)",
      "getArtefacts (action)",
      "reorderArtefacts (action)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "store",
  },

  // 8.6. Validation, Types, Mapper, Constantes
  {
    path: "lib/validation/artefact.ts",
    displayOrder: 65,
    role: "Schémas Zod pour les artefacts",
    responsibilities: [
      "CreateArtefactSchema : name, description (optional), slug (regex), type (enum), path, role, functioning, imports (array), exports (array), props (record), usedBy (array), notes (optional), projectId (uuid)",
      "UpdateArtefactSchema : CreateArtefactSchema.partial()",
    ],
    fonctionnement: "Exporte les schémas utilisés côté client et serveur.",
    useby: [
      "components/artefact/ArtefactForm.tsx",
      "actions/artefact/createArtefact.ts",
      "actions/artefact/updateArtefact.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)", "ArtifactType (enum)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Le champ props est validé comme un objet JSON (z.record(z.unknown()) ou un schema plus strict).",
    type: "validation",
  },
  {
    path: "features/artefact/artefact.types.ts",
    displayOrder: 66,
    role: "Typage métier pour les artefacts",
    responsibilities: [
      "Artefact (DTO) : { id, name, slug, description, displayOrder, type, path, role, functioning, imports, exports, props, usedBy, notes, projectId, creatorId, createdAt, updatedAt }",
      "ArtefactFormValues : { name, slug, description, type, path, role, functioning, imports: string[], exports: string[], props: Record<string, any>, usedBy: string[], notes?: string, projectId: string }",
      "ArtefactFilters : { search?: string; type?: ArtifactType; projectId?: string }",
    ],
    fonctionnement: "Interfaces TypeScript pures, sans dépendance Prisma.",
    useby: [
      "features/artefact/artefact.mapper.ts",
      "stores/artefactStore.ts",
      "components/artefact/*",
      "actions/artefact/*",
    ],
    props: ["Aucune"],
    imports: ["ArtifactType (enum)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "validation",
  },
  {
    path: "features/artefact/artefact.mapper.ts",
    displayOrder: 67,
    role: "Transformation de données pour les artefacts",
    responsibilities: [
      "toDto(prismaArtefact): Artefact — Prisma -> UI",
      "toForm(artefact): ArtefactFormValues — Artefact -> valeurs par défaut du formulaire",
      "fromForm(values): CreateArtefactInput — formulaire -> input Prisma (incluant la conversion des tableaux et du JSON)",
    ],
    fonctionnement: "Fonctions de mapping pures.",
    useby: [
      "actions/artefact/getArtefacts.ts",
      "components/artefact/ArtefactDialog.tsx",
    ],
    props: ["Aucune"],
    imports: [
      "Artefact (prisma type)",
      "Artefact, ArtefactFormValues (DTO types)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Le champ props est sérialisé/désérialisé pour correspondre à Prisma.JsonValue.",
    type: "validation",
  },
  {
    path: "features/artefact/artefact.constants.ts",
    displayOrder: 68,
    role: "Constantes du module Artefact",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "DEFAULT_SORT = 'displayOrder'",
      "PAGE_SIZE = 20",
      "ARTIFACT_TYPE_OPTIONS = [...] (valeurs de l'enum)",
    ],
    fonctionnement: "Exporte des valeurs statiques réutilisées.",
    useby: [
      "components/artefact/ArtefactPage.tsx",
      "components/artefact/ArtefactColumns.tsx",
      "components/artefact/ArtefactForm.tsx",
      "stores/artefactStore.ts",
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
