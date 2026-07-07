//

/*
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
      "DragHandle, utilise l'import en accord avec l'existant",
      "format (date-fns)",
      "Badge (ui)",
    ],
    exports: ["getTeamColumns"],
    sideEffects: [],
    status: "to-dev",
    note: "La colonne drag handle ne doit PAS instancier ses propres listeners ici : CrudTable les injecte via contexte (voir DragHandle v2).",
    type: "component",



*/
// components/team/TeamColumns.tsx

import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { DragHandle } from "@/components/crud/DragHandle";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import type { Team } from "@/features/team/team.types";

/**
 * Retourne la définition des colonnes pour le tableau des équipes.
 * La colonne d'actions (edit/delete/open) est injectée par CrudTable.
 * La colonne drag handle est présente mais les listeners sont gérés par CrudTable via contexte.
 * @param workspaceId - L'identifiant du workspace (nécessaire pour construire les liens vers les projets)
 */
export function getTeamColumns(workspaceId: string): ColumnDef<Team>[] {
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
      cell: ({ row }) => (
        <Link
          href={`/workspaces/${workspaceId}/teams/${row.original.id}/projects`}
          className="hover:underline text-blue-600 font-medium"
        >
          {row.original.name}
        </Link>
      ),
    },
    {
      accessorKey: "slug",
      header: "Slug",
      cell: ({ row }) => (
        <span className="text-muted-foreground">{row.original.slug}</span>
      ),
    },
    {
      accessorKey: "parent",
      header: "Parent",
      cell: ({ row }) => {
        // parent est un objet relationnel, mais dans le DTO on a seulement parentId
        // Si vous avez chargé la relation, vous pouvez afficher le nom du parent.
        // Ici on suppose qu'on a parentId seulement, donc on affiche "—" ou un placeholder.
        // Vous pouvez enrichir le DTO avec le nom du parent si besoin.
        return <span className="text-muted-foreground">—</span>;
      },
    },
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
    {
      accessorKey: "createdAt",
      header: "Créé le",
      cell: ({ row }) => {
        const date = new Date(row.original.createdAt);
        return <span>{format(date, "dd/MM/yyyy", { locale: fr })}</span>;
      },
    },
  ];
}
