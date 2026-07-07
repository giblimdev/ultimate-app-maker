//

/*

 path: "features/project/components/ProjectColumns.tsx",
    displayOrder: 4,
    role: "Définition des colonnes du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, nom, slug, statut (badge), date de création",
      "NE PAS définir la colonne actions (edit/delete/move) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement: "Fonction pure getProjectColumns() retournant ColumnDef<Project>[].",
    useby: ["features/project/components/ProjectPage.tsx"],
    props: ["Aucune"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
    ],
    exports: ["getProjectColumns"],
    sideEffects: [],
    status: "to-dev",
    note: "La colonne drag handle ne doit PAS instancier ses propres listeners.",
    type: "component",
*/
// features/project/components/ProjectColumns.tsx

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { DragHandle } from "@/components/crud/DragHandle";
import { PROJECT_STATUS_COLORS } from "@/features/project/project.constants";
import type { Project } from "@/features/project/project.types";

/**
 * Définition des colonnes du tableau des projets.
 * Fonction pure, sans callback, car les actions (edit/delete/reorder) sont gérées par CrudTable.
 * @returns {ColumnDef<Project>[]} Colonnes pour le tableau
 */
export function getProjectColumns(): ColumnDef<Project>[] {
  const statusLabels: Record<string, string> = {
    DRAFT: "Brouillon",
    IN_PROGRESS: "En cours",
    COMPLETED: "Terminé",
    ARCHIVED: "Archivé",
  };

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
          {row.original.slug}
        </span>
      ),
    },
    // Statut (badge)
    {
      accessorKey: "status",
      header: "Statut",
      cell: ({ row }) => {
        const status = row.original.status;
        const color = PROJECT_STATUS_COLORS[status] || "secondary";
        return (
          <Badge variant={color as any}>{statusLabels[status] || status}</Badge>
        );
      },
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
