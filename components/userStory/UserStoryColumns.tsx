//

/*
path: "features/user-story/components/UserStoryColumns.tsx",
    displayOrder: 6,
    role: "Définition des colonnes du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, nom, slug, description (tronquée), date de création",
      "NE PAS définir la colonne actions (edit/delete/move) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement:
      "Fonction pure getUserStoryColumns() retournant ColumnDef<UserStory>[].",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: ["Aucune"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
    ],
    exports: ["getUserStoryColumns"],
    sideEffects: [],
    status: "to-dev",
    note: "Pas de statut propre ; on peut ajouter un indicateur d'activité ou de priorité si présent.",
    type: "component",
*/
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { DragHandle as DragHandleComponent } from "@/components/crud/DragHandle";
import type { UserStory } from "@/features/user-story/user-story.types";

interface GetUserStoryColumnsOptions {
  workspaceId?: string;
  teamId?: string;
  projectId?: string;
}

/**
 * Définition des colonnes du tableau des user stories.
 * Fonction pure, sans callback, car les actions (edit/delete/reorder) sont gérées par CrudTable.
 * @param options - Peut contenir workspaceId, teamId, projectId pour activer le lien sur le nom.
 * @returns {ColumnDef<UserStory>[]} Colonnes pour le tableau
 */
export function getUserStoryColumns(
  options?: GetUserStoryColumnsOptions,
): ColumnDef<UserStory>[] {
  const { workspaceId, teamId, projectId } = options || {};

  return [
    // Colonne de réorganisation (drag handle)
    {
      id: "drag",
      header: "",
      cell: ({ row }) => <DragHandleComponent id={row.original.id} />,
      size: 40,
      enableSorting: false,
    },
    // Nom (avec lien vers la page de détail si les IDs sont fournis)
    {
      accessorKey: "name",
      header: "Nom",
      cell: ({ row }) => {
        const userStory = row.original;
        const content = <span className="font-medium">{userStory.name}</span>;

        if (workspaceId && teamId && projectId) {
          return (
            <Link
              href={`/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/user-stories/${userStory.id}`}
              className="hover:underline"
            >
              {content}
            </Link>
          );
        }
        return content;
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
    // Description (tronquée)
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => {
        const desc = row.original.description;
        return desc ? desc.slice(0, 60) + (desc.length > 60 ? "…" : "") : "—";
      },
    },
    // Statut (actif / inactif)
    {
      accessorKey: "isActive",
      header: "Statut",
      cell: ({ row }) => {
        const isActive = row.original.isActive;
        return (
          <Badge variant={isActive ? "default" : "secondary"}>
            {isActive ? "Actif" : "Inactif"}
          </Badge>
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
