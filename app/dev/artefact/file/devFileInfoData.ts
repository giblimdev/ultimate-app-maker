//@/app/dev/file/DevFileInfoData.ts
/*
model File {
  id          String     @id @default(cuid())
  name        String
  description String?
  slug        String
  path        String
  fileStatu   FileStatus
  artefactId  String
  creatorId   String
  isActive    Boolean    @default(true)
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  artefact Artefact @relation(fields: [artefactId], references: [id], onDelete: Cascade)
  creator  User     @relation(fields: [creatorId], references: [id])

  @@unique([artefactId, slug])
  @@index([artefactId])
}

enum FileStatus {
  DRAFT
  TODO
  REVIEW
  APPROVED
  PUBLISHED
  ARCHIVED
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
  // 9. MODULE FILE (CRUD) — AVEC RÉORGANISATION (displayOrder)
  // ============================================================

  // 9.1. Page Next.js
  {
    path: "app/files/page.tsx",
    displayOrder: 70,
    role: "Page principale SSR des fichiers",
    responsibilities: [
      "Charger les données initiales via Server Action getFiles (triées par displayOrder ASC)",
      "Passer initialFiles à FilePage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module files. Ne contient aucune logique métier, uniquement le fetch initial.",
    useby: ["Navigation principale (menu app)"],
    imports: ["getFiles (action)", "FilePage"],
    sideEffects: [],
    exports: ["default"],
    status: "to-dev",
    note: "La page peut éventuellement accepter un filtre artefactId via query param.",
    type: "page",
  },

  // 9.2. Composants métier
  {
    path: "components/file/FilePage.tsx",
    displayOrder: 71,
    role: "Conteneur principal et orchestrateur de la page File",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer FileHeader, CrudToolbar, CrudTable, FileDialog, FileDeleteDialog",
      "Gérer les états locaux des dialogues : { mode: 'create'|'edit', open: boolean, target: File|null }",
      "Construire les colonnes via FileColumns (avec drag handle) et les passer à CrudTable",
      "Fournir rowKey='id' et onReorder à CrudTable : onReorder appelle store.reorderFiles(newOrder) (optimistic update) puis store.commitReorder() ; en cas d'échec, le store gère lui-même le rollback",
      "Fournir search/view state à CrudToolbar (état local)",
      "Gérer le filtrage par artefact (via paramètre d'URL ou sélecteur)",
    ],
    fonctionnement:
      "Composant client. Reçoit initialFiles en props. Utilise useFileStore pour lire/écrire la liste.",
    useby: ["app/files/page.tsx"],
    props: ["initialFiles: File[]"],
    imports: [
      "useFileStore",
      "FileHeader",
      "CrudToolbar",
      "CrudTable",
      "FileColumns",
      "FileDialog",
      "FileDeleteDialog",
      "useState",
      "useSearchParams",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Le DnD est activé via onReorder, comme pour Workspace.",
    type: "component",
  },
  {
    path: "components/file/FileHeader.tsx",
    displayOrder: 72,
    role: "En-tête informatif",
    responsibilities: [
      "Afficher le titre, la description et le compteur de fichiers",
    ],
    fonctionnement: "Composant UI pur, sans état.",
    useby: ["components/file/FilePage.tsx"],
    props: ["count: number", "artefactName?: string"],
    imports: ["FileText (lucide-react)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/file/FileColumns.tsx",
    displayOrder: 73,
    role: "Définition des colonnes de données du tableau (avec réorganisation)",
    responsibilities: [
      "Définir les colonnes : drag handle (DragHandle), nom, slug, chemin, statut (badge), artefact (nom), date de création",
      "NE PAS définir la colonne actions (edit/delete) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement:
      "Fonction pure getFileColumns() qui retourne ColumnDef<File>[]. N'a besoin d'aucun callback.",
    useby: ["components/file/FilePage.tsx"],
    props: ["Aucune (fonction sans paramètre)"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
      "FileStatus (enum)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "La colonne DragHandle est obligatoire pour permettre le DnD via CrudTable.",
    type: "component",
  },
  {
    path: "components/file/FileForm.tsx",
    displayOrder: 74,
    role: "Formulaire création/modification d'un fichier",
    responsibilities: [
      "Gérer les champs : nom, slug, description, path, fileStatu (select), artefactId (select)",
      "Valider avec Zod (CreateFileSchema ou UpdateFileSchema)",
      "Gérer l'état loading",
      "Récupérer la liste des artefacts via props",
    ],
    fonctionnement:
      "Utilise React Hook Form + zodResolver. Reçoit defaultValues et un onSubmit.",
    useby: ["components/file/FileDialog.tsx"],
    props: [
      "defaultValues?: Partial<FileFormValues>",
      "onSubmit: (data: FileFormValues) => Promise<void>",
      "loading?: boolean",
      "artefacts: Artefact[]  // liste des artefacts disponibles",
    ],
    imports: [
      "useForm (react-hook-form)",
      "zodResolver",
      "CreateFileSchema",
      "Input, Textarea, Select, Button (ui)",
      "Loader2 (lucide-react)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "displayOrder n'apparaît pas dans le formulaire ; il est géré automatiquement (ordre en fin de liste ou via réorganisation).",
    type: "component",
  },
  {
    path: "components/file/FileDialog.tsx",
    displayOrder: 75,
    role: "Dialogue unique de création ET de modification d'un fichier",
    responsibilities: [
      "Gérer l'ouverture et la fermeture du dialogue",
      "Afficher FileForm avec les bonnes valeurs par défaut",
      "En mode 'create' : formulaire vide, appelle createFileAction",
      "En mode 'edit' : pré-remplir via file.mapper.toForm(file), appelle updateFileAction",
      "Afficher les notifications de succès ou d'erreur (useToast)",
      "Appeler onSuccess() pour rafraîchir le store",
      "Charger les artefacts nécessaires (via props)",
    ],
    fonctionnement: "Composant contrôlé unique. Utilise CrudFormDialog.",
    useby: ["components/file/FilePage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "file?: File | null",
      "onSuccess: () => void",
      "artefacts: Artefact[]",
    ],
    imports: [
      "CrudFormDialog",
      "FileForm",
      "createFileAction",
      "updateFileAction",
      "file.mapper (toForm)",
      "useToast",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "components/file/FileDeleteDialog.tsx",
    displayOrder: 76,
    role: "Confirmation de suppression",
    responsibilities: [
      "Afficher un message de confirmation avec le nom du fichier ciblé",
      "Appeler deleteFileAction au clic sur Confirmer",
      "Afficher les notifications de succès ou d'erreur",
    ],
    fonctionnement: "Utilise ConfirmDialog (générique).",
    useby: ["components/file/FilePage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "file: File | null",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteFileAction", "useToast"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },

  // 9.3. Server (features/file/data/)
  {
    path: "features/file/data/queries.ts",
    displayOrder: 77,
    role: "Requêtes Prisma (lecture) pour les fichiers",
    responsibilities: [
      "getFilesByUser(userId, filters?: { artefactId?: string, status?: FileStatus }): Promise<File[]> — triés par `displayOrder` ASC",
      "getFileById(id, userId): Promise<File | null>",
      "getFilesByArtefact(artefactId, userId): Promise<File[]> — triés par displayOrder ASC",
    ],
    fonctionnement:
      "Appels directs prisma.file.findMany / findFirst. Filtre userId (via creatorId) obligatoire. OrderBy obligatoire sur displayOrder.",
    useby: ["actions/file/getFiles.ts"],
    props: ["Aucune (fonctions)"],
    imports: [
      "import prisma from @/lib/prisma;",
      "import type { File, FileStatus } from @/lib/generated/prisma/client;",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Tri par displayOrder ASC pour que le DnD fonctionne correctement.",
    type: "server",
  },
  {
    path: "features/file/data/mutations.ts",
    displayOrder: 78,
    role: "Mutations Prisma (écriture) pour les fichiers (avec reorder)",
    responsibilities: [
      "createFile(data, userId) — calcule le displayOrder (max + 1) pour placer en fin de liste",
      "updateFile(id, userId, data)",
      "deleteFile(id, userId)",
      "reorderFiles(userId, orderedIds: string[]) -> transaction prisma.$transaction pour mettre à jour les displayOrder de chaque fichier",
    ],
    fonctionnement: "Fonctions pures, sans auth() ni revalidatePath.",
    useby: [
      "actions/file/createFile.ts",
      "actions/file/updateFile.ts",
      "actions/file/deleteFile.ts",
      "actions/file/reorderFiles.ts",
    ],
    props: ["Aucune (fonctions)"],
    imports: [
      "import prisma from @/lib/prisma;",
      "import type { File, Prisma } from @/lib/generated/prisma/client;",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "La transaction reorder met à jour chaque displayOrder dans l'ordre du tableau orderedIds.",
    type: "server",
  },

  // 9.4. Server Actions (actions/file/)
  {
    path: "actions/file/getFiles.ts",
    displayOrder: 79,
    role: "Récupérer la liste des fichiers (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth()",
      "Appeler queries.getFilesByUser(session.user.id, filters)",
      "Mapper les résultats Prisma en DTO via file.mapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne File[] triée par displayOrder.",
    useby: ["app/files/page.tsx", "stores/fileStore.ts (refresh)"],
    props: ["filters?: { artefactId?: string; status?: FileStatus }"],
    imports: [
      "import { auth } from @/lib/auth/auth;",
      "getFilesByUser (queries)",
      "file.mapper (toDto)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/file/createFile.ts",
    displayOrder: 80,
    role: "Créer un fichier",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider les données avec CreateFileSchema (Zod)",
      "Appeler mutations.createFile (qui gère le displayOrder automatiquement)",
      "revalidatePath('/files')",
    ],
    fonctionnement: "Server Action. Retourne { success, data?, error? }.",
    useby: ["components/file/FileDialog.tsx (mode='create')"],
    props: ["data: FileFormValues"],
    imports: [
      "auth",
      "CreateFileSchema",
      "createFile (mutation)",
      "revalidatePath",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Le displayOrder est calculé en base de données (max + 1).",
    type: "action",
  },
  {
    path: "actions/file/updateFile.ts",
    displayOrder: 81,
    role: "Modifier un fichier",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier la propriété via userId",
      "Valider les données avec UpdateFileSchema",
      "Appeler mutations.updateFile",
      "revalidatePath('/files')",
    ],
    fonctionnement: "Server Action. Retourne { success, data?, error? }.",
    useby: ["components/file/FileDialog.tsx (mode='edit')"],
    props: ["id: string", "data: Partial<FileFormValues>"],
    imports: [
      "auth",
      "UpdateFileSchema",
      "updateFile (mutation)",
      "file.mapper (toDto)",
      "revalidatePath",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },
  {
    path: "actions/file/deleteFile.ts",
    displayOrder: 82,
    role: "Supprimer un fichier",
    responsibilities: [
      "Vérifier l'authentification",
      "Vérifier la propriété via userId",
      "Appeler mutations.deleteFile",
      "revalidatePath('/files')",
    ],
    fonctionnement: "Server Action. Retourne { success, error? }.",
    useby: ["components/file/FileDeleteDialog.tsx"],
    props: ["id: string"],
    imports: ["auth", "deleteFile (mutation)", "revalidatePath"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Hard delete.",
    type: "action",
  },
  {
    path: "actions/file/reorderFiles.ts",
    displayOrder: 83,
    role: "Persister le nouvel ordre des fichiers",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderFiles(userId, orderedIds)",
      "revalidatePath('/files')",
    ],
    fonctionnement:
      "Server Action. Reçoit un tableau d'IDs ordonnés. Exécute la transaction Prisma.",
    useby: ["stores/fileStore.ts (commitReorder)"],
    props: ["orderedIds: string[]"],
    imports: ["auth", "reorderFiles (mutation)", "revalidatePath"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
  },

  // 9.5. Store Zustand (avec snapshot pour rollback)
  {
    path: "stores/fileStore.ts",
    displayOrder: 84,
    role: "État global du module File (avec gestion du reorder optimiste)",
    responsibilities: [
      "Stocker la liste des fichiers (triés par displayOrder)",
      "setInitialData(files) : hydratation SSR",
      "refresh() : recharge via getFiles",
      "reorderFiles(newOrder) : optimistic update avec snapshot",
      "rollbackReorder() : restaure le snapshot si l'action serveur échoue",
      "commitReorder() : appelle actions/reorderFiles puis vide le snapshot",
      "clear() : reset du store",
      "Stocker les filtres actifs (artefactId, status)",
    ],
    fonctionnement:
      "Store Zustand avec snapshot mémoire pour permettre le rollback synchrone en cas d'échec de la Server Action.",
    useby: ["components/file/FilePage.tsx"],
    props: ["Aucune"],
    imports: [
      "create (zustand)",
      "File (type)",
      "getFiles (action)",
      "reorderFiles (action)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Le snapshot est stocké en mémoire (pas persisté).",
    type: "store",
  },

  // 9.6. Validation, Types, Mapper, Constantes
  {
    path: "lib/validation/file.ts",
    displayOrder: 85,
    role: "Schémas Zod pour les fichiers",
    responsibilities: [
      "CreateFileSchema : name, description (optional), slug (regex), path, fileStatu (enum), artefactId (uuid)",
      "UpdateFileSchema : CreateFileSchema.partial()",
    ],
    fonctionnement: "Exporte les schémas utilisés côté client et serveur.",
    useby: [
      "components/file/FileForm.tsx",
      "actions/file/createFile.ts",
      "actions/file/updateFile.ts",
    ],
    props: ["Aucune"],
    imports: ["z (zod)", "FileStatus (enum)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug est unique par artefact (contrainte @@unique).",
    type: "validation",
  },
  {
    path: "features/file/file.types.ts",
    displayOrder: 86,
    role: "Typage métier pour les fichiers",
    responsibilities: [
      "File (DTO) : { id, name, slug, description, path, fileStatu, displayOrder, artefactId, creatorId, createdAt, updatedAt }",
      "FileFormValues : { name, slug, description, path, fileStatu, artefactId }",
      "FileFilters : { search?: string; status?: FileStatus; artefactId?: string }",
    ],
    fonctionnement: "Interfaces TypeScript pures, sans dépendance Prisma.",
    useby: [
      "features/file/file.mapper.ts",
      "stores/fileStore.ts",
      "components/file/*",
      "actions/file/*",
    ],
    props: ["Aucune"],
    imports: ["FileStatus (enum)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "displayOrder est dans le DTO mais pas dans le formulaire (géré automatiquement).",
    type: "validation",
  },
  {
    path: "features/file/file.mapper.ts",
    displayOrder: 87,
    role: "Transformation de données pour les fichiers",
    responsibilities: [
      "toDto(prismaFile): File — Prisma -> UI (inclut displayOrder)",
      "toForm(file): FileFormValues — File -> valeurs par défaut du formulaire (sans displayOrder)",
      "fromForm(values): CreateFileInput — formulaire -> input Prisma (sans displayOrder, car géré automatiquement)",
    ],
    fonctionnement: "Fonctions de mapping pures.",
    useby: ["actions/file/getFiles.ts", "components/file/FileDialog.tsx"],
    props: ["Aucune"],
    imports: ["File (prisma type)", "File, FileFormValues (DTO types)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "toForm ignore displayOrder car ce n'est pas un champ éditable.",
    type: "validation",
  },
  {
    path: "features/file/file.constants.ts",
    displayOrder: 88,
    role: "Constantes du module File",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "PAGE_SIZE = 20",
      "FILE_STATUS_OPTIONS = [...] (valeurs de l'enum FileStatus)",
    ],
    fonctionnement: "Exporte des valeurs statiques réutilisées.",
    useby: [
      "components/file/FilePage.tsx",
      "components/file/FileColumns.tsx",
      "components/file/FileForm.tsx",
      "stores/fileStore.ts",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "validation",
  },
];
