// features/epic/components/EpicColumns.tsx

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import Link from "next/link"; // ← Import correct depuis next/link (et non lucide-react)
import { Badge } from "@/components/ui/badge";
import { DragHandle } from "@/components/crud/DragHandle";
import { EPIC_STATUS_COLORS } from "@/features/epic/epic.constants";
import type { Epic } from "@/features/epic/epic.types";

interface GetEpicColumnsOptions {
  workspaceId: string;
  teamId: string;
  projectId: string;
}

/**
 * Définition des colonnes du tableau des epics.
 * Fonction pure, sans callback, car les actions (edit/delete/reorder) sont gérées par CrudTable.
 * @param options - Contient workspaceId, teamId, projectId pour construire les liens vers les user stories.
 * @returns {ColumnDef<Epic>[]} Colonnes pour le tableau
 */
export function getEpicColumns(
  options: GetEpicColumnsOptions,
): ColumnDef<Epic>[] {
  const { workspaceId, teamId, projectId } = options;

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
    // Nom (avec lien vers les user stories de l'epic)
    {
      accessorKey: "name",
      header: "Nom",
      cell: ({ row }) => {
        const epic = row.original;
        return (
          <Link
            href={`/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/epics/${epic.id}/userStory`}
            className="hover:underline font-medium"
          >
            {epic.name}
          </Link>
        );
      },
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
        const color = EPIC_STATUS_COLORS[status] || "secondary";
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
