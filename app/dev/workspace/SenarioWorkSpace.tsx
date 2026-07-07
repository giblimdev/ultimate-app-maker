import React from "react";
import {
  Plus,
  Pencil,
  Trash2,
  GripVertical,
  ArrowUpDown,
  CheckCircle2,
  XCircle,
  RefreshCw,
} from "lucide-react";

type CasUsage = {
  id: string;
  titre: string;
  icone: React.ReactNode;
  declencheur: string;
  flux: string[];
  schema: string;
  couleur: string;
};

const casUsageData: CasUsage[] = [
  {
    id: "create",
    titre: "Créer un workspace",
    icone: <Plus className="h-5 w-5" />,
    declencheur: 'Bouton "Créer" dans CrudToolbar',
    flux: [
      "WorkspacePage.handleCreate → dialogMode='create'",
      "WorkspaceDialog affiche WorkspaceForm (vide)",
      "Soumission → createWorkspaceAction(data)",
      "Validation Zod + toCreate → CreateWorkspaceData",
      "createWorkspace (mutations) : displayOrder = max+1",
      "Prisma INSERT → revalidatePath('/workspaces')",
      "Retour DTO → store.refresh() → UI mise à jour",
    ],
    schema:
      "WorkspaceFormValues → CreateWorkspaceData → Prisma → Workspace DTO → Store → UI",
    couleur: "border-emerald-500",
  },
  {
    id: "update",
    titre: "Modifier un workspace",
    icone: <Pencil className="h-5 w-5" />,
    declencheur: 'Icône "Modifier" (crayon) dans la ligne',
    flux: [
      "CrudTable.onEdit → WorkspacePage.handleEdit",
      "WorkspaceDialog en mode 'edit' (pré-rempli via toForm)",
      "Soumission → updateWorkspaceAction(id, data)",
      "Validation Zod (partiel) + toUpdate → UpdateWorkspaceData",
      "Prisma UPDATE avec where: { id, userId }",
      "revalidatePath('/workspaces') → store.refresh()",
    ],
    schema:
      "WorkspaceFormValues (partiel) → UpdateWorkspaceData → Prisma → DTO → Store → UI",
    couleur: "border-blue-500",
  },
  {
    id: "delete",
    titre: "Supprimer un workspace",
    icone: <Trash2 className="h-5 w-5" />,
    declencheur: 'Icône "Supprimer" (poubelle) dans la ligne',
    flux: [
      "CrudTable.onDelete → WorkspacePage.handleDelete",
      "WorkspaceDeleteDialog → ConfirmDialog",
      "Confirmation → deleteWorkspaceAction(id)",
      "deleteWorkspace (mutations) : Prisma DELETE",
      "revalidatePath('/workspaces') → store.refresh()",
    ],
    schema: "id → Prisma DELETE → revalidation → Store → UI",
    couleur: "border-red-500",
  },
  {
    id: "reorder-dnd",
    titre: "Réorganiser (Drag & Drop)",
    icone: <GripVertical className="h-5 w-5" />,
    declencheur: "Glisser une ligne avec la poignée (::)",
    flux: [
      "onDragEnd → arrayMove → mise à jour locale",
      "onReorder(newData) → store.reorderWorkspaces (optimiste)",
      "store.commitReorder() → reorderWorkspacesAction(orderedIds)",
      "reorderWorkspaces (mutations) : transaction Prisma",
      "Succès → snapshot=null / Échec → rollback",
      "revalidatePath('/workspaces')",
    ],
    schema:
      "Workspace[] (local) → orderedIds[] → Transaction Prisma → Rollback si échec",
    couleur: "border-purple-500",
  },
  {
    id: "reorder-arrows",
    titre: "Réorganiser (Flèches)",
    icone: <ArrowUpDown className="h-5 w-5" />,
    declencheur: "Boutons ↑ / ↓ (non implémenté)",
    flux: [
      "Même logique que Drag & Drop",
      "Mise à jour locale → store.reorderWorkspaces",
      "Persistance via reorderWorkspacesAction",
      "Transaction Prisma → revalidatePath",
    ],
    schema: "identique au Drag & Drop",
    couleur: "border-amber-500",
  },
];

export default function SenarioWorkSpace() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* En-tête */}
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <RefreshCw className="h-6 w-6 text-primary animate-spin-slow" />
          Cas d’usage — Module Workspace
        </h1>
        <p className="text-muted-foreground mt-1">
          Documentation visuelle des flux utilisateur (création, modification,
          suppression, réorganisation)
        </p>
      </div>

      {/* Grille responsive */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {casUsageData.map((cas) => (
          <div
            key={cas.id}
            className={`border-t-4 ${cas.couleur} rounded-lg shadow-sm bg-card p-5 transition-all hover:shadow-md`}
          >
            {/* En-tête de la carte */}
            <div className="flex items-center gap-2 mb-3">
              <div className={`p-1.5 rounded-full bg-muted`}>{cas.icone}</div>
              <h2 className="text-lg font-semibold">{cas.titre}</h2>
            </div>

            {/* Déclencheur */}
            <div className="text-sm text-muted-foreground mb-3">
              <span className="font-medium">Déclencheur :</span>{" "}
              {cas.declencheur}
            </div>

            {/* Flux */}
            <div className="mb-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                🔄 Flux des données
              </p>
              <ul className="mt-1 space-y-0.5 text-sm">
                {cas.flux.map((etape, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-primary text-xs mt-0.5">▸</span>
                    <span>{etape}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Schéma */}
            <div className="pt-2 border-t border-border/50">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                📐 Schéma de données
              </p>
              <p className="text-xs font-mono bg-muted/50 px-2 py-1 rounded mt-1 break-all">
                {cas.schema}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Pied de page */}
      <div className="text-center text-sm text-muted-foreground border-t pt-4">
        <p>
          ⚡ Mises à jour optimistes • <span className="text-green-500">✔</span>{" "}
          Rollback intégré •
          <span className="text-blue-500"> revalidatePath</span> • Store Zustand
        </p>
      </div>
    </div>
  );
}
