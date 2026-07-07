//

/*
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
    sideEffects: [],
    status: "a_creer",
    note: "Retirer onEdit/onDelete des props et l'import de WorkspaceActions : ces responsabilités sont désormais portées par CrudTable + CrudActions.",
    type: "component",
*/
// components/workSpace/WorkspaceColumns.tsx

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { DragHandle } from "@/components/crud/DragHandle";
import type { Workspace } from "@/features/workspace/workspace.types";

/**
 * Définition des colonnes du tableau des workspaces.
 * Fonction pure, sans callback, car les actions (edit/delete) sont gérées par CrudTable.
 * @returns {ColumnDef<Workspace>[]} Colonnes pour le tableau
 */
export function getWorkspaceColumns(): ColumnDef<Workspace>[] {
  return [
    // Colonne de réorganisation (drag handle)
    {
      id: "drag",
      header: "",
      cell: ({ row }) => <DragHandle id={row.original.id} />,
      size: 40,
      enableSorting: false,
    },
    // Nom
    {
      accessorKey: "name",
      header: "Nom",
      cell: ({ row }) => (
        <span className="font-medium">{row.original.name}</span>
      ),
    },
    // Slug
    {
      accessorKey: "slug",
      header: "Slug",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          /{row.original.slug}
        </span>
      ),
    },
    // Statut (actif / inactif)
    {
      accessorKey: "isActive",
      header: "Statut",
      cell: ({ row }) => (
        <Badge variant={row.original.isActive ? "default" : "secondary"}>
          {row.original.isActive ? "Actif" : "Inactif"}
        </Badge>
      ),
    },
    // Date de création
    {
      accessorKey: "createdAt",
      header: "Créé le",
      cell: ({ row }) => {
        const date = new Date(row.original.createdAt);
        return format(date, "dd/MM/yyyy HH:mm", { locale: fr });
      },
    },
  ];
}
