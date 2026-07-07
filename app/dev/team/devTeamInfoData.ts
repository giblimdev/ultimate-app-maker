// ============================================================
// TEAM MODULE - DESCRIPTION DES FICHIERS À DÉVELOPPER
// Architecture identique à Workspace, réutilisant les génériques
// v2 : corrige la couche data/, le DnD, les boutons d'ordre, le cycle de hiérarchie
// ============================================================

/*

model Team {
  id           String   @id @default(cuid())
  name         String
  description  String?
  slug         String   @unique
  logo         String?
  color        String?
  icon         String?
  parentId     String?
  displayOrder Int      @default(0)
  workspaceId  String
  creatorId    String
  isActive     Boolean  @default(true)
  isSystem     Boolean  @default(false)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  parent      Team?        @relation("TeamHierarchy", fields: [parentId], references: [id], onDelete: SetNull)
  children    Team[]       @relation("TeamHierarchy")
  workspace   Workspace    @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  creator     User         @relation(fields: [creatorId], references: [id])
  members     TeamMember[]
  projects    Project[]
  sprintTeams SprintTeam[]

  @@unique([workspaceId, slug])
  @@index([workspaceId])
  @@index([parentId])
  @@index([slug])
  @@map("teams")

*/

export type Team = {
  id: string;
  name: string;
  description?: string;
  slug: string;
  logo?: string;
  color?: string;
  icon?: string;
  parentId?: string;
  parent?: Team | null;
  displayOrder: number;
  workspaceId: string;
  creatorId: string;
  isActive: boolean;
  isSystem: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TeamFormValues = {
  name: string;
  description?: string;
  slug: string;
  logo?: string;
  color?: string;
  icon?: string;
  parentId?: string;
  isActive: boolean;
};

export const teamFiles = [
  // ============================================================
  // 1. PAGE NEXT.JS
  // ============================================================
  {
    path: "app/workspaces/[workspaceId]/teams/page.tsx",
    displayOrder: 1,
    role: "Page SSR des équipes d'un workspace",
    responsibilities: [
      "Récupérer le paramètre d'URL : workspaceId",
      "Charger les données initiales via getTeams (Server Action)",
      "Passer initialTeams et workspaceId à TeamPage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module Team pour un workspace.",
    useby: ["Liens internes / partage d'URL"],
    imports: ["getTeams (action)", "TeamPage"],
    sideEffects: [],
    exports: ["default"],
    status: "to-dev",
    note: "La route est dynamique : /workspaces/[workspaceId]/teams",
    type: "page",
    why: "C'est la page qui est affichée quand l'utilisateur navigue vers /workspaces/[workspaceId]/teams. Elle est responsable du chargement initial des données.",
    dependsOn: ["getTeams (action)", "TeamPage (component)"],
    testStrategy:
      "Vérifier que la page charge bien les données et les passe à TeamPage.",
  },

  // ============================================================
  // 2. COMPOSANTS MÉTIER (features/team/components/)
  // ============================================================
  {
    path: "features/team/components/TeamPage.tsx",
    displayOrder: 2,
    role: "Conteneur principal et orchestrateur (comme WorkspacePage)",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer TeamHeader, CrudToolbar, CrudTable, TeamDialog, TeamDeleteDialog",
      "Gérer les états locaux des dialogues : { mode: 'create'|'edit', open: boolean, target: Team|null }",
      "Construire les colonnes via TeamColumns et les passer à CrudTable",
      "Fournir rowKey='id', onReorder, onMoveUp et onMoveDown à CrudTable :",
      "  - onReorder(newData) appelle store.reorderTeams(newOrder) puis store.commitReorder() (déclenché par le DnD)",
      "  - onMoveUp(row) / onMoveDown(row) recalculent un tableau réordonné localement (swap avec le voisin) puis appellent la MÊME logique que onReorder — flèches et DnD doivent converger vers un seul chemin de persistance",
      "Fournir search/view state à CrudToolbar (état local)",
    ],
    fonctionnement:
      "Composant client. Reçoit initialTeams et workspaceId en props. Utilise useTeamStore.",
    useby: ["app/workspaces/[workspaceId]/teams/page.tsx"],
    props: ["initialTeams: Team[]", "workspaceId: string"],
    imports: [
      "useTeamStore",
      "TeamHeader",
      "CrudToolbar (existant)",
      "CrudTable (existant)",
      "TeamColumns",
      "TeamDialog",
      "TeamDeleteDialog",
      "useState",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "IMPORTANT : sans le branchement onMoveUp/onMoveDown ici, les flèches de CrudActions resteront visuellement présentes mais inertes.",
    type: "component",
  },
  {
    path: "features/team/components/TeamHeader.tsx",
    displayOrder: 3,
    role: "En‑tête informatif",
    responsibilities: [
      "Afficher le titre, la description (optionnelle) et le compteur",
    ],
    fonctionnement: "Composant UI pur, sans état.",
    useby: ["features/team/components/TeamPage.tsx"],
    props: ["count: number", "workspaceName?: string"],
    imports: ["Users (lucide-react)"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
  {
    path: "features/team/components/TeamColumns.tsx",
    displayOrder: 4,
    role: "Définition des colonnes du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, nom, slug, parent (nom du parent), statut (badge actif/inactif), date de création",
      "NE PAS définir la colonne actions (edit/delete/move) : c'est CrudTable qui l'injecte via CrudActions",
    ],
    fonctionnement:
      "Fonction pure getTeamColumns() retournant ColumnDef<Team>[].",
    useby: ["features/team/components/TeamPage.tsx"],
    props: ["Aucune"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle (existant, corrigé v2)",
      "format (date-fns)",
      "Badge (ui)",
    ],
    exports: ["getTeamColumns"],
    sideEffects: [],
    status: "to-dev",
    note: "La colonne drag handle ne doit PAS instancier ses propres listeners ici : CrudTable les injecte via contexte (voir DragHandle v2).",
    type: "component",
  },
  {
    path: "features/team/components/TeamForm.tsx",
    displayOrder: 5,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs : nom, slug, description, logo, couleur, icône, parent (select), actif",
      "Valider avec Zod (CreateTeamSchema ou UpdateTeamSchema)",
      "Gérer l'état loading",
      "Afficher la liste des équipes disponibles pour le parent (exclure l'équipe en cours en edit via excludeId)",
    ],
    fonctionnement:
      "Utilise React Hook Form + zodResolver. Reçoit defaultValues, onSubmit, teams (liste) et excludeId.",
    useby: ["features/team/components/TeamDialog.tsx"],
    props: [
      "defaultValues?: Partial<TeamFormValues>",
      "onSubmit: (data: TeamFormValues) => Promise<void>",
      "loading?: boolean",
      "teams: Team[]",
      "excludeId?: string",
    ],
    imports: [
      "useForm (react-hook-form)",
      "zodResolver",
      "CreateTeamSchema",
      "Input, Textarea, Switch, Select (ui)",
      "Loader2 (lucide-react)",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "excludeId ne suffit pas à empêcher tous les cycles (ex: A → B → A à deux niveaux) : le filtre côté UI est un confort, la vraie garantie vient d'assertNoCycle côté mutation.",
    type: "component",
  },
  {
    path: "features/team/components/TeamDialog.tsx",
    displayOrder: 6,
    role: "Dialogue unique de création ET de modification (utilise CrudFormDialog)",
    responsibilities: [
      "Gérer l'ouverture/fermeture",
      "Afficher TeamForm avec les bonnes valeurs",
      "En mode 'create' : appelle createTeamAction",
      "En mode 'edit' : pré‑remplit via team.mapper.toForm(team), appelle updateTeamAction",
      "Afficher les notifications (useToast)",
      "Appeler onSuccess() pour rafraîchir le store",
    ],
    fonctionnement:
      "Wrapper de CrudFormDialog (existant). Le choix create/update se fait par la prop `mode`.",
    useby: ["features/team/components/TeamPage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "team?: Team | null",
      "workspaceId: string",
      "teams: Team[]",
      "onSuccess: () => void",
    ],
    imports: [
      "CrudFormDialog (existant)",
      "TeamForm",
      "createTeamAction",
      "updateTeamAction",
      "team.mapper (toForm)",
      "useToast",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "CrudFormDialog est déjà développé. Ce composant n'est qu'un orchestreur : la conversion réelle DTO ↔ Prisma se fait dans team.mapper (toForm côté lecture, fromForm côté écriture, appelé par les Server Actions).",
    type: "component",
    why: "Centraliser la logique de création/édition dans un seul dialogue. Évite de dupliquer le code pour create et edit.",
    dependsOn: [
      "CrudFormDialog",
      "TeamForm",
      "createTeamAction",
      "updateTeamAction",
      "team.mapper",
    ],
    testStrategy:
      "Tester l'ouverture/fermeture, la soumission du formulaire, l'affichage des toasts, et l'appel à onSuccess.",
  },
  {
    path: "features/team/components/TeamDeleteDialog.tsx",
    displayOrder: 7,
    role: "Confirmation de suppression (utilise ConfirmDialog)",
    responsibilities: [
      "Afficher un message avec le nom de l'équipe ciblée",
      "Appeler deleteTeamAction au clic sur Confirmer",
      "Afficher les notifications",
    ],
    fonctionnement: "Utilise ConfirmDialog (existant).",
    useby: ["features/team/components/TeamPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "team: Team | null",
      "workspaceId: string",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog (existant)", "deleteTeamAction", "useToast"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "ConfirmDialog est 100% générique et ignore ce qu'est une Team. TeamDeleteDialog est le seul endroit qui sait quel texte afficher (nom de l'équipe) et quelle action appeler (deleteTeamAction avec id + workspaceId).",
    type: "component",
    why: "Encapsuler la logique de confirmation et d'appel à l'action de suppression. Réutilisable si on veut supprimer depuis un autre endroit (ex: menu contextuel).",
    dependsOn: ["ConfirmDialog", "deleteTeamAction"],
    testStrategy:
      "Tester l'affichage du message, la confirmation, l'annulation, et l'appel à onSuccess.",
  },

  // ============================================================
  // 3. DATA LAYER (features/team/data/) — corrigé v2
  // ============================================================
  {
    path: "features/team/data/queries.ts",
    displayOrder: 8,
    role: "Requêtes Prisma (lecture) - couche d'accès aux données",
    responsibilities: [
      "getTeamsByWorkspace(workspaceId): Promise<PrismaTeam[]> — triées par displayOrder ASC",
      "getTeamById(id, workspaceId): Promise<PrismaTeam | null> — vérifie l'appartenance au workspace via le filtre where",
    ],
    fonctionnement:
      "Fonctions async pures : pas de auth(), pas de revalidatePath(). Prennent workspaceId en paramètre explicite (jamais déduit d'une session) pour rester réutilisables hors contexte web (scripts de seed, tests, jobs cron).",
    useby: ["actions/team/getTeams.ts"],
    props: ["Aucune (fonctions)"],
    imports: ["prisma (@/lib/prisma)", "Team (type Prisma, @prisma/client)"],
    exports: ["getTeamsByWorkspace", "getTeamById"],
    sideEffects: ["Lecture en base uniquement"],
    status: "to-dev",
    note: "Ne PAS importer auth() ici : la vérification d'identité est la responsabilité de la Server Action appelante, pas de cette couche.",
    type: "server",
    why: "Séparer la logique d'accès aux données de la logique métier (auth, validation, revalidation). Permet de réutiliser ces fonctions ailleurs que dans les Server Actions (scripts de seed, tests d'intégration, jobs).",
    dependsOn: ["lib/prisma.ts"],
    testStrategy:
      "Tester avec une base de test : vérifier que les requêtes retournent les bonnes données et respectent le filtre workspaceId (isolation multi-tenant).",
    exampleCode: `
import prisma from "@/lib/prisma";
import type { Team as PrismaTeam } from "@prisma/client";

export async function getTeamsByWorkspace(workspaceId: string): Promise<PrismaTeam[]> {
  return prisma.team.findMany({
    where: { workspaceId },
    orderBy: { displayOrder: "asc" },
  });
}

export async function getTeamById(id: string, workspaceId: string): Promise<PrismaTeam | null> {
  return prisma.team.findFirst({
    where: { id, workspaceId },
  });
}
`.trim(),
  },
  {
    path: "features/team/data/mutations.ts",
    displayOrder: 9,
    role: "Mutations Prisma (écriture) - couche d'accès aux données",
    responsibilities: [
      "createTeam(data, workspaceId, creatorId) — calcule displayOrder = max(displayOrder du workspace) + 1",
      "updateTeam(id, workspaceId, data) — vérifie l'appartenance (findFirst) avant update ; si data.parentId est fourni, appelle assertNoCycle pour empêcher qu'une équipe devienne son propre ancêtre",
      "deleteTeam(id, workspaceId) — vérifie l'appartenance avant delete",
      "reorderTeams(workspaceId, orderedIds: string[]) — transaction Prisma qui met à jour displayOrder = index pour chaque id, scopée au workspaceId",
      "assertNoCycle(teamId, newParentId) — fonction privée (non exportée), remonte la chaîne des parents et lève une erreur si teamId est retrouvé dans cette chaîne",
    ],
    fonctionnement:
      "Fonctions async pures, sans auth() ni revalidatePath(). Chaque fonction reçoit workspaceId explicitement pour garantir l'isolation multi-tenant au niveau de la donnée elle-même, pas seulement au niveau de l'action.",
    useby: [
      "actions/team/createTeam.ts",
      "actions/team/updateTeam.ts",
      "actions/team/deleteTeam.ts",
      "actions/team/reorderTeams.ts",
    ],
    props: ["Aucune"],
    imports: ["prisma (@/lib/prisma)", "TeamFormValues (../team.types)"],
    exports: ["createTeam", "updateTeam", "deleteTeam", "reorderTeams"],
    sideEffects: ["Écriture en base : create/update/delete/transaction"],
    status: "to-dev",
    note: "assertNoCycle est indispensable dès que parentId est modifiable : sans elle, un update malformé peut créer une boucle A→B→A qui casse tout affichage arborescent et toute requête récursive.",
    type: "server",
    why: "Séparer la logique d'écriture de la logique métier. Réutilisable hors Server Actions (scripts, tests).",
    dependsOn: ["lib/prisma.ts"],
    testStrategy:
      "Tester chaque mutation avec une base de test : vérifier création/modification/suppression, la transaction reorderTeams, et qu'un cycle de hiérarchie est bien rejeté.",
    exampleCode: `
import prisma from "@/lib/prisma";
import type { TeamFormValues } from "../team.types";

export async function createTeam(data: TeamFormValues, workspaceId: string, creatorId: string) {
  const last = await prisma.team.findFirst({
    where: { workspaceId },
    orderBy: { displayOrder: "desc" },
    select: { displayOrder: true },
  });
  return prisma.team.create({
    data: { ...data, workspaceId, creatorId, displayOrder: (last?.displayOrder ?? -1) + 1 },
  });
}

export async function updateTeam(id: string, workspaceId: string, data: Partial<TeamFormValues>) {
  const existing = await prisma.team.findFirst({ where: { id, workspaceId } });
  if (!existing) throw new Error("Team not found in this workspace");

  if (data.parentId) await assertNoCycle(id, data.parentId);

  return prisma.team.update({ where: { id }, data });
}

export async function deleteTeam(id: string, workspaceId: string) {
  const existing = await prisma.team.findFirst({ where: { id, workspaceId } });
  if (!existing) throw new Error("Team not found in this workspace");
  return prisma.team.delete({ where: { id } });
}

export async function reorderTeams(workspaceId: string, orderedIds: string[]) {
  return prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.team.update({
        where: { id, workspaceId },
        data: { displayOrder: index },
      })
    )
  );
}

async function assertNoCycle(teamId: string, newParentId: string) {
  let current: string | null = newParentId;
  while (current) {
    if (current === teamId) throw new Error("Cycle de hiérarchie détecté");
    const parent = await prisma.team.findUnique({
      where: { id: current },
      select: { parentId: true },
    });
    current = parent?.parentId ?? null;
  }
}
`.trim(),
  },

  // ============================================================
  // 4. SERVER ACTIONS (actions/team/)
  // ============================================================
  {
    path: "actions/team/getTeams.ts",
    displayOrder: 10,
    role: "Récupérer la liste des équipes (SSR)",
    responsibilities: [
      "Vérifier l'authentification via auth() (existant)",
      "Vérifier que l'utilisateur a accès au workspace (optionnel)",
      "Appeler queries.getTeamsByWorkspace(workspaceId)",
      "Mapper les résultats via teamMapper.toDto",
    ],
    fonctionnement: "Server Action. Retourne Team[].",
    useby: [
      "app/workspaces/[workspaceId]/teams/page.tsx",
      "stores/teamStore.ts (refresh)",
    ],
    props: ["workspaceId: string"],
    imports: [
      "auth (@/lib/auth/auth, existant)",
      "getTeamsByWorkspace (features/team/data/queries)",
      "teamMapper (features/team/team.mapper)",
    ],
    exports: ["getTeams"],
    sideEffects: [],
    status: "to-dev",
    note: "auth() est déjà implémenté.",
    type: "action",
  },
  {
    path: "actions/team/createTeam.ts",
    displayOrder: 11,
    role: "Créer une équipe",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec CreateTeamSchema (safeParse pour retourner une erreur propre plutôt que throw)",
      "Appeler mutations.createTeam avec workspaceId et creatorId (session.user.id)",
      "Mapper le résultat via teamMapper.toDto avant de le retourner",
      "revalidatePath(`/workspaces/${workspaceId}/teams`)",
    ],
    fonctionnement:
      "Server Action. Reçoit workspaceId et data (unknown, validé ici). Retourne { success, data?, error? }.",
    useby: ["features/team/components/TeamDialog.tsx (mode='create')"],
    props: ["workspaceId: string", "data: unknown"],
    imports: [
      "auth (existant)",
      "CreateTeamSchema (lib/validation/team)",
      "createTeam (features/team/data/mutations)",
      "teamMapper (features/team/team.mapper)",
      "revalidatePath (next/cache)",
    ],
    exports: ["createTeamAction"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "action",
    exampleCode: `
"use server";
import { auth } from "@/lib/auth/auth";
import { CreateTeamSchema } from "@/lib/validation/team";
import { createTeam } from "@/features/team/data/mutations";
import { teamMapper } from "@/features/team/team.mapper";
import { revalidatePath } from "next/cache";

export async function createTeamAction(workspaceId: string, data: unknown) {
  const session = await auth();
  if (!session) return { success: false, error: "Unauthorized" };

  const parsed = CreateTeamSchema.safeParse(data);
  if (!parsed.success) return { success: false, error: parsed.error.message };

  const team = await createTeam(parsed.data, workspaceId, session.user.id);
  revalidatePath(\`/workspaces/\${workspaceId}/teams\`);
  return { success: true, data: teamMapper.toDto(team) };
}
`.trim(),
  },
  {
    path: "actions/team/updateTeam.ts",
    displayOrder: 12,
    role: "Modifier une équipe",
    responsibilities: [
      "Vérifier l'authentification",
      "Valider avec UpdateTeamSchema",
      "Appeler mutations.updateTeam (qui vérifie l'appartenance au workspace ET l'absence de cycle en interne)",
      "revalidatePath(`/workspaces/${workspaceId}/teams`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/team/components/TeamDialog.tsx (mode='edit')"],
    props: ["id: string", "workspaceId: string", "data: unknown"],
    imports: [
      "auth (existant)",
      "UpdateTeamSchema",
      "updateTeam (features/team/data/mutations)",
      "revalidatePath",
    ],
    exports: ["updateTeamAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Ne pas revérifier le cycle ici : c'est déjà fait par assertNoCycle dans mutations.ts. Cette action reste un simple chef d'orchestre.",
    type: "action",
  },
  {
    path: "actions/team/deleteTeam.ts",
    displayOrder: 13,
    role: "Supprimer une équipe",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.deleteTeam (qui vérifie l'appartenance au workspace)",
      "revalidatePath(`/workspaces/${workspaceId}/teams`)",
    ],
    fonctionnement: "Server Action.",
    useby: ["features/team/components/TeamDeleteDialog.tsx"],
    props: ["id: string", "workspaceId: string"],
    imports: [
      "auth (existant)",
      "deleteTeam (features/team/data/mutations)",
      "revalidatePath",
    ],
    exports: ["deleteTeamAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Attention : le champ Prisma parent a onDelete: SetNull. Supprimer une équipe parente ne supprime pas ses enfants, elle les détache (parentId devient null). C'est voulu, mais informe l'utilisateur si nécessaire.",
    type: "action",
  },
  {
    path: "actions/team/reorderTeams.ts",
    displayOrder: 14,
    role: "Persister le nouvel ordre (utilisé par le DnD ET par les flèches)",
    responsibilities: [
      "Vérifier l'authentification",
      "Appeler mutations.reorderTeams(workspaceId, orderedIds)",
      "revalidatePath(`/workspaces/${workspaceId}/teams`)",
    ],
    fonctionnement:
      "Server Action. Reçoit la liste COMPLÈTE des ids dans le nouvel ordre, pas juste l'élément déplacé — que le déclencheur soit un drag ou un clic sur une flèche.",
    useby: ["stores/teamStore.ts (commitReorder)"],
    props: ["workspaceId: string", "orderedIds: string[]"],
    imports: [
      "auth (existant)",
      "reorderTeams (features/team/data/mutations)",
      "revalidatePath",
    ],
    exports: ["reorderTeamsAction"],
    sideEffects: [],
    status: "to-dev",
    note: "Un seul point d'entrée de persistance pour DnD et flèches évite les incohérences : les deux UI construisent un tableau réordonné côté client puis appellent cette même action.",
    type: "action",
  },

  // ============================================================
  // 5. STORE (stores/teamStore.ts)
  // ============================================================
  {
    path: "stores/teamStore.ts",
    displayOrder: 15,
    role: "État global du module Team (identique à workspaceStore)",
    responsibilities: [
      "Stocker la liste des équipes (pour un workspace donné)",
      "setInitialData(teams) : hydratation SSR",
      "refresh(workspaceId) : recharge via getTeams",
      "reorderTeams(newOrder) : optimistic update avec snapshot (utilisé par le DnD)",
      "moveUp(id) / moveDown(id) : swap local avec le voisin direct dans le tableau trié, puis appelle reorderTeams(newOrder) en interne — chemin partagé avec le DnD",
      "rollbackReorder() : restaure le snapshot si commitReorder échoue",
      "commitReorder() : appelle reorderTeamsAction puis vide le snapshot",
      "clear() : reset",
    ],
    fonctionnement: "Store Zustand (déjà utilisé pour workspaceStore).",
    useby: ["features/team/components/TeamPage.tsx"],
    props: ["Aucune"],
    imports: [
      "create (zustand) (existant)",
      "Team (type)",
      "getTeams (action)",
      "reorderTeamsAction (action)",
    ],
    exports: ["useTeamStore"],
    sideEffects: [],
    status: "to-dev",
    note: "moveUp/moveDown sont de simples wrappers autour de reorderTeams : ils ne dupliquent pas la logique de persistance, ils ne font que recalculer le nouvel ordre local avant de la déclencher.",
    type: "store",
  },

  // ============================================================
  // 6. TYPES, VALIDATION, MAPPER, CONSTANTES
  // ============================================================
  {
    path: "features/team/team.types.ts",
    displayOrder: 16,
    role: "Typage métier",
    responsibilities: ["Team (DTO)", "TeamFormValues", "TeamFilters"],
    fonctionnement: "Interfaces TypeScript pures.",
    useby: ["features/team/*", "stores/teamStore.ts", "actions/team/*"],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["Team", "TeamFormValues", "TeamFilters"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "types",
  },
  {
    path: "lib/validation/team.ts",
    displayOrder: 17,
    role: "Schémas Zod",
    responsibilities: [
      "CreateTeamSchema : name (min1), slug (regex), description optionnel, logo, color, icon, parentId optionnel, isActive (default true)",
      "UpdateTeamSchema : CreateTeamSchema.partial()",
    ],
    fonctionnement: "Exporte les schémas.",
    useby: [
      "features/team/components/TeamForm.tsx",
      "actions/team/createTeam.ts",
      "actions/team/updateTeam.ts",
    ],
    props: ["Aucune"],
    imports: [
      "z (zod) (existant, ≥3.10 pour compat @hookform/resolvers v4 — cf. fix workspace)",
    ],
    exports: ["CreateTeamSchema", "UpdateTeamSchema"],
    sideEffects: [],
    status: "to-dev",
    note: "Réutilise le même correctif Zod v4 déjà validé sur le module workspace.",
    type: "validation",
  },
  {
    path: "features/team/team.mapper.ts",
    displayOrder: 18,
    role: "Transformation de données",
    responsibilities: [
      "toDto(prismaTeam): Team — Prisma -> DTO",
      "toForm(team): TeamFormValues — Team -> valeurs du formulaire (mode edit)",
      "fromForm(values, workspaceId, creatorId): TeamFormValues -> input Prisma (mode create/update)",
    ],
    fonctionnement: "Fonctions de mapping pures, sans accès base ni réseau.",
    useby: [
      "actions/team/getTeams.ts",
      "actions/team/createTeam.ts",
      "features/team/components/TeamDialog.tsx",
    ],
    props: ["Aucune"],
    imports: ["Team (type Prisma)", "Team, TeamFormValues (DTO types)"],
    exports: ["teamMapper"],
    sideEffects: [],
    status: "to-dev",
    note: "fromForm n'était pas explicitement câblé dans createTeam.ts/updateTeam.ts : assure-toi de l'appeler avant createTeam/updateTeam si les formes DTO et Prisma divergent (ex: champs calculés).",
    type: "mapper",
  },
  {
    path: "features/team/team.constants.ts",
    displayOrder: 19,
    role: "Constantes du module",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "DEFAULT_SORT = 'displayOrder'",
    ],
    fonctionnement: "Exporte des valeurs statiques.",
    useby: ["features/team/components/TeamPage.tsx", "stores/teamStore.ts"],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["DEFAULT_VIEW", "DEFAULT_SORT"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "constants",
  },

  // ============================================================
  // 7. FICHIERS RÉUTILISÉS (2 corrigés v2 : CrudTable, DragHandle)
  // ============================================================
  {
    path: "components/crud/CrudToolbar.tsx",
    displayOrder: 20,
    role: "Barre d'outils CRUD générique",
    responsibilities: [
      "Recherche (SearchInput)",
      "Bouton Créer",
      "Changement de vue (ViewSelector)",
      "Refresh",
    ],
    fonctionnement:
      "Reçoit des callbacks. Ne connaît aucun modèle métier. UI pure.",
    useby: ["features/team/components/TeamPage.tsx"],
    props: [
      "searchValue: string",
      "onSearch: (value: string) => void",
      "onCreate: () => void",
      "view: 'table' | 'card'",
      "onViewChange: (view: 'table' | 'card') => void",
      "onRefresh: () => void",
    ],
    imports: ["SearchInput", "ViewSelector", "Button"],
    sideEffects: [],
    exports: ["CrudToolbar"],
    status: "done",
    note: "Déjà existant - à ne pas recréer",
    type: "generic",
  },
  {
    path: "components/crud/CrudTable.tsx",
    displayOrder: 21,
    role: "Tableau CRUD générique avec réorganisation optionnelle — LOGIQUE DnD CORRIGÉE v2",
    responsibilities: [
      "Afficher DataTable avec les colonnes reçues",
      "Gérer loading / empty states",
      "Injecter dynamiquement la colonne actions via CrudActions, en lui passant onEdit/onDelete/onMoveUp/onMoveDown pour CHAQUE ligne",
      "Si onReorder est fourni : englober les lignes dans <DndContext><SortableContext items={data.map(r => r[rowKey])}>",
      "Envelopper CHAQUE ligne (pas juste le handle) dans un composant SortableRow qui appelle useSortable({id}) et applique transform/transition sur la <tr> elle-même",
      "Passer les `listeners` renvoyés par useSortable au DragHandle de la ligne (via prop ou contexte), PAS l'inverse",
    ],
    fonctionnement:
      "Wrapper de DataTable. DnD conditionnel via onReorder. Le point-clé du fix : useSortable doit être appelé au niveau de la LIGNE, pas au niveau du DragHandle isolé — sinon la ligne ne bouge jamais visuellement même si le drag est détecté.",
    useby: ["features/team/components/TeamPage.tsx"],
    props: [
      "data: any[]",
      "columns: ColumnDef[]",
      "loading: boolean",
      "rowKey: string",
      "onEdit: (row: any) => void",
      "onDelete: (row: any) => void",
      "onOpen?: (row: any) => void",
      "onReorder?: (newData: any[]) => void",
      "onMoveUp?: (row: any) => void", // ← AJOUT v2 : sans ça, les flèches de CrudActions n'ont aucun effet
      "onMoveDown?: (row: any) => void", // ← AJOUT v2
    ],
    imports: [
      "DataTable",
      "CrudActions",
      "CrudEmpty",
      "CrudLoading",
      "DndContext, SortableContext (dnd-kit)",
      "useSortable, CSS (dnd-kit/sortable, dnd-kit/utilities)",
      "arrayMove (dnd-kit/sortable)",
    ],
    sideEffects: [],
    exports: ["CrudTable"],
    status: "to-dev",
    note: "Statut changé de 'done' à 'to-dev' : le composant existant ne relie pas onMoveUp/onMoveDown et place probablement useSortable au mauvais niveau (sur le handle plutôt que sur la ligne). À corriger avant de considérer le DnD et les flèches comme fonctionnels.",
    type: "generic",
    exampleCode: `
function SortableRow({ id, children }: { id: string; children: (listeners: any) => React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  return (
    <tr ref={setNodeRef} style={style} {...attributes}>
      {children(listeners)}
    </tr>
  );
}
// Dans CrudTable :
// <DndContext onDragEnd={handleDragEnd}>
//   <SortableContext items={data.map(r => r[rowKey])}>
//     {data.map(row => (
//       <SortableRow key={row[rowKey]} id={row[rowKey]}>
//         {(listeners) => renderRowCells(row, { dragListeners: listeners })}
//       </SortableRow>
//     ))}
//   </SortableContext>
// </DndContext>
`.trim(),
  },
  {
    path: "components/crud/CrudActions.tsx",
    displayOrder: 22,
    role: "Boutons d'action génériques (Edit, Delete, Open, Duplicate, Move Up, Move Down)",
    responsibilities: [
      "Afficher Edit, Delete, Open (si fourni), Duplicate (si fourni)",
      "Afficher les flèches Haut/Bas pour réordonner (si les callbacks onMoveUp/onMoveDown sont fournis)",
    ],
    fonctionnement:
      "UI pure, rendue par CrudTable pour chaque ligne. Les boutons sont conditionnels : ils n'apparaissent que si leur callback est défini.",
    useby: ["components/crud/CrudTable.tsx"],
    props: [
      "onEdit?: () => void",
      "onDelete?: () => void",
      "onOpen?: () => void",
      "onDuplicate?: () => void",
      "onMoveUp?: () => void",
      "onMoveDown?: () => void",
    ],
    imports: [
      "Button",
      "Pencil, Trash2, ExternalLink, Copy, ChevronUp, ChevronDown (lucide-react)",
    ],
    sideEffects: [],
    exports: ["CrudActions"],
    status: "to-dev",
    note: "Ce composant a déjà les bonnes props (onMoveUp/onMoveDown). Le maillon manquant n'est pas ici mais dans CrudTable, qui ne les relie pas encore à TeamPage.",
    type: "generic",
    why: "Fournir des actions rapides (modifier, supprimer, voir, dupliquer, déplacer) pour chaque ligne du tableau. Les flèches complètent le DnD pour les utilisateurs qui préfèrent cliquer (accessibilité, mobile).",
    dependsOn: ["Button", "lucide-react"],
    testStrategy:
      "Vérifier que chaque bouton apparaît uniquement si son callback est défini, et que les callbacks sont bien exécutés au clic.",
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
    fonctionnement: "Wrapper de Dialog. Reçoit children et onSubmit.",
    useby: ["features/team/components/TeamDialog.tsx"],
    props: [
      "open: boolean",
      "title: string",
      "loading: boolean",
      "onClose: () => void",
      "onSubmit: (data: unknown) => void",
      "children: ReactNode",
    ],
    imports: ["Dialog", "Button"],
    sideEffects: [],
    exports: ["CrudFormDialog"],
    status: "done",
    note: "Déjà existant - à ne pas recréer",
    type: "generic",
  },
  {
    path: "components/crud/DragHandle.tsx",
    displayOrder: 24,
    role: "Poignée de glissement pour DnD (réordonnancement par glisser-déposer) — CORRIGÉ v2",
    responsibilities: [
      "Afficher une icône 'hamburger' (GripVertical)",
      "NE PAS appeler useSortable elle-même : recevoir les `listeners` en prop, fournis par la SortableRow parente dans CrudTable",
    ],
    fonctionnement:
      "Composant purement visuel + interactif via les listeners reçus. useSortable est appelé une seule fois, au niveau de la ligne (CrudTable), pas ici — sinon le drag est détecté par le hook mais aucune ligne ne bouge, car le style de transformation n'est jamais appliqué à la <tr>.",
    useby: ["features/team/components/TeamColumns.tsx (via CrudTable)"],
    props: ["listeners: DraggableSyntheticListeners"], // ← changement v2 : plus de prop `id`
    imports: ["GripVertical (lucide-react)"],
    sideEffects: [],
    exports: ["DragHandle"],
    status: "to-dev",
    note: "Statut changé de 'to-dev' (déjà correct) à re-confirmer 'to-dev' : c'est très probablement la cause du bug 'pas d'erreur mais ne fonctionne pas'. Le composant avait sa propre instance de useSortable au lieu de recevoir les listeners d'une ligne parente.",
    type: "generic",
    why: "Isoler la zone cliquable du drag (juste l'icône) du reste de la ligne (qui reste cliquable pour l'édition), tout en laissant la ligne entière se déplacer visuellement.",
    dependsOn: ["dnd-kit"],
    testStrategy:
      "Vérifier que seul un clic-glissé sur l'icône déclenche le déplacement, que la ligne entière suit le curseur, et que l'ordre persiste en base après relâchement.",
    exampleCode: `
import { GripVertical } from "lucide-react";
import type { DraggableSyntheticListeners } from "@dnd-kit/core";

export function DragHandle({ listeners }: { listeners: DraggableSyntheticListeners }) {
  return <GripVertical {...listeners} className="cursor-grab touch-none" />;
}
`.trim(),
  },
  {
    path: "components/crud/SearchInput.tsx",
    displayOrder: 25,
    role: "Champ de recherche avec debounce",
    responsibilities: ["Contrôler la valeur", "Débouncer 300ms"],
    fonctionnement: "Input contrôlé avec useEffect + setTimeout.",
    useby: ["components/crud/CrudToolbar.tsx"],
    props: [
      "value: string",
      "onChange: (value: string) => void",
      "placeholder?: string",
    ],
    imports: ["Input", "useEffect", "useState"],
    sideEffects: [],
    exports: ["SearchInput"],
    status: "done",
    note: "Déjà existant - à ne pas recréer",
    type: "generic",
  },
  {
    path: "components/crud/ViewSelector.tsx",
    displayOrder: 26,
    role: "Switch d'affichage (table / cards / kanban)",
    responsibilities: ["Afficher des boutons de toggle", "Appeler onChange"],
    fonctionnement: "Utilise ToggleGroup (shadcn/ui).",
    useby: ["components/crud/CrudToolbar.tsx"],
    props: [
      "value: 'table' | 'card' | 'kanban'",
      "onChange: (value: 'table' | 'card' | 'kanban') => void",
    ],
    imports: ["ToggleGroup", "LayoutGrid, List, Kanban (lucide-react)"],
    sideEffects: [],
    exports: ["ViewSelector"],
    status: "done",
    note: "Déjà existant - à ne pas recréer. NB : aucun composant TeamCard n'existe encore dans ce module si tu actives réellement la vue 'card'.",
    type: "generic",
  },
  {
    path: "components/crud/CrudLoading.tsx",
    displayOrder: 27,
    role: "Skeleton de chargement",
    responsibilities: ["Afficher un nombre de lignes en skeleton"],
    fonctionnement: "Utilise Skeleton (shadcn/ui).",
    useby: ["components/crud/CrudTable.tsx"],
    props: ["rows?: number"],
    imports: ["Skeleton"],
    sideEffects: [],
    exports: ["CrudLoading"],
    status: "done",
    note: "Déjà existant - à ne pas recréer",
    type: "generic",
  },
  {
    path: "components/crud/CrudEmpty.tsx",
    displayOrder: 28,
    role: "État vide",
    responsibilities: [
      "Afficher un message 'aucune donnée'",
      "Bouton créer optionnel",
    ],
    fonctionnement: "UI statique.",
    useby: ["components/crud/CrudTable.tsx"],
    props: ["title?: string", "description?: string", "onCreate?: () => void"],
    imports: ["Button", "FileText (lucide-react)"],
    sideEffects: [],
    exports: ["CrudEmpty"],
    status: "done",
    note: "Déjà existant - à ne pas recréer",
    type: "generic",
  },
  {
    path: "components/dialog/ConfirmDialog.tsx",
    displayOrder: 29,
    role: "Dialogue de confirmation générique",
    responsibilities: ["Afficher un message et des boutons Confirmer/Annuler"],
    fonctionnement: "Modal contrôlé. Reçoit onConfirm et onClose.",
    useby: ["features/team/components/TeamDeleteDialog.tsx"],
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
    sideEffects: [],
    exports: ["ConfirmDialog"],
    status: "done",
    note: "Déjà existant - à ne pas recréer",
    type: "generic",
  },
  {
    path: "components/table/DataTable.tsx",
    displayOrder: 30,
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
    sideEffects: [],
    exports: ["DataTable"],
    status: "done",
    note: "Déjà existant - à ne pas recréer",
    type: "generic",
  },

  // ============================================================
  // 8. UTILITAIRES RÉUTILISÉS
  // ============================================================
  {
    path: "lib/utils/slugify.ts",
    displayOrder: 31,
    role: "Génération de slug à partir d'une chaîne",
    responsibilities: [
      "Transformer un texte en slug (minuscules, tirets, sans accents)",
    ],
    fonctionnement: "Fonction pure.",
    useby: ["features/team/components/TeamForm.tsx (optionnel)"],
    props: ["Aucune (fonction)"],
    imports: ["Aucun"],
    sideEffects: [],
    exports: ["slugify"],
    status: "done",
    note: "Déjà existant - à ne pas recréer",
    type: "util",
  },
  {
    path: "lib/prisma.ts",
    displayOrder: 32,
    role: "Instance Prisma partagée",
    responsibilities: ["Exporte une instance unique de PrismaClient"],
    fonctionnement: "Singleton Prisma.",
    useby: ["features/team/data/queries.ts", "features/team/data/mutations.ts"],
    props: ["Aucune"],
    imports: ["@prisma/client"],
    sideEffects: [],
    exports: ["prisma"],
    status: "done",
    note: "Déjà existant - à ne pas recréer",
    type: "util",
  },
  {
    path: "lib/auth/auth.ts",
    displayOrder: 33,
    role: "Authentification Next.js (Auth.js)",
    responsibilities: ["Exporter auth() pour vérifier la session"],
    fonctionnement: "Wrapper de NextAuth.",
    useby: [
      "actions/team/getTeams.ts",
      "actions/team/createTeam.ts",
      "actions/team/updateTeam.ts",
      "actions/team/deleteTeam.ts",
      "actions/team/reorderTeams.ts",
    ],
    props: ["Aucune"],
    imports: ["NextAuth"],
    sideEffects: [],
    exports: ["auth"],
    status: "done",
    note: "Déjà existant - à ne pas recréer",
    type: "util",
  },
  {
    path: "lib/validation/workspace.ts",
    displayOrder: 34,
    role: "Schémas Zod pour Workspace (référence)",
    responsibilities: ["Contient les schémas de validation pour Workspace"],
    fonctionnement: "Exporte CreateWorkspaceSchema, UpdateWorkspaceSchema.",
    useby: ["Ne pas confondre avec team.ts"],
    props: ["Aucune"],
    imports: ["z (zod)"],
    sideEffects: [],
    exports: ["CreateWorkspaceSchema", "UpdateWorkspaceSchema"],
    status: "done",
    note: "Déjà existant - pour référence uniquement",
    type: "util",
  },
];

/*
============================================================
CHANGELOG v2 (résumé des corrections apportées vs v1)
============================================================

1. features/team/data/queries.ts et mutations.ts
   -> Ajout d'exampleCode avec l'implémentation réelle.
   -> mutations.ts : ajout de assertNoCycle() pour empêcher les boucles de hiérarchie,
      et calcul explicite du displayOrder à la création (max + 1).

2. components/crud/CrudTable.tsx
   -> statut passé de "done" à "to-dev" : il manquait onMoveUp/onMoveDown dans les props,
      et le pattern useSortable était probablement mal placé (sur le handle, pas la ligne).
   -> Ajout du pattern SortableRow : useSortable doit s'appliquer à la <tr> entière.

3. components/crud/DragHandle.tsx
   -> Changement de prop : `id: string` -> `listeners: DraggableSyntheticListeners`.
   -> Le handle ne doit plus appeler useSortable lui-même ; il reçoit les listeners
      de la ligne parente. C'est la cause probable du bug "pas d'erreur mais ne marche pas".

4. features/team/components/TeamPage.tsx
   -> Ajout de la responsabilité de brancher onMoveUp/onMoveDown vers le store,
      en réutilisant le même chemin de persistance que le DnD (reorderTeamsAction).

5. stores/teamStore.ts
   -> Ajout de moveUp(id) / moveDown(id), wrappers qui réutilisent reorderTeams()
      en interne plutôt que de dupliquer la logique de persistance.

6. actions/team/*.ts
   -> Noms de fonctions clarifiés avec suffixe Action (createTeamAction, etc.)
      pour éviter la confusion avec les fonctions de mutations.ts qui portent le même nom.
   -> createTeam.ts : exampleCode complet montrant safeParse + teamMapper.toDto.
============================================================
*/
