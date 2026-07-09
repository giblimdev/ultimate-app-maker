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
// features/project/components/ProjectColumns.tsx
// features/project/components/ProjectColumns.tsx

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { DragHandle } from "@/components/crud/DragHandle";
import { PROJECT_STATUS_COLORS } from "@/features/project/project.constants";
import type { Project } from "@/features/project/project.types";

interface GetProjectColumnsOptions {
  workspaceId?: string;
  teamId?: string;
}

export function getProjectColumns(
  options?: GetProjectColumnsOptions,
): ColumnDef<Project>[] {
  const { workspaceId, teamId } = options || {};

  // 🔥 LOG pour voir ce qui est reçu
  console.log("[getProjectColumns] options reçues :", options);
  console.log(
    "[getProjectColumns] workspaceId:",
    workspaceId,
    "teamId:",
    teamId,
  );

  const statusLabels: Record<string, string> = {
    DRAFT: "Brouillon",
    IN_PROGRESS: "En cours",
    COMPLETED: "Terminé",
    ARCHIVED: "Archivé",
  };

  return [
    {
      id: "drag",
      header: "",
      cell: ({ row }) => <DragHandle id={row.original.id} />,
      size: 40,
      enableSorting: false,
    },
    {
      accessorKey: "name",
      header: "Nom",
      cell: ({ row }) => {
        const project = row.original;

        // 🔥 Si les IDs sont présents, on affiche un lien
        if (workspaceId && teamId) {
          return (
            <Link
              href={`/workspaces/${workspaceId}/teams/${teamId}/projects/${project.id}`}
              className="hover:underline font-medium"
            >
              {project.name}
            </Link>
          );
        }

        // Sinon, simple texte
        return <span className="font-medium">{project.name}</span>;
      },
    },
    {
      accessorKey: "slug",
      header: "Slug",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.slug}
        </span>
      ),
    },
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
