//

/*
 path: "components/task/TaskColumns.tsx",
    displayOrder: 4,
    role: "Définition des colonnes de données du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, titre, statut (badge), priorité (badge), userStory (nom), date de création",
      "NE PAS définir la colonne actions (edit/delete) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement:
      "Fonction pure getTaskColumns() qui retourne ColumnDef<Task>[].",
    useby: ["components/task/TaskPage.tsx"],
    props: ["Aucune (fonction sans paramètre)"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
      "TaskStatus, Priority (enums)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",

*/

// components/task/TaskColumns.tsx
import { ColumnDef } from "@tanstack/react-table";
import { DragHandle } from "@/components/crud/DragHandle";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import type { Task } from "@/features/task/task.types";
import {
  TASK_STATUS_OPTIONS,
  PRIORITY_OPTIONS,
  TASK_STATUS_COLORS,
  PRIORITY_COLORS,
} from "@/features/task/task.constants";

/**
 * Retourne la définition des colonnes pour le tableau des tâches.
 * La colonne d'actions (edit/delete) est injectée automatiquement par CrudTable.
 * La colonne drag handle est présente, les listeners sont gérés par CrudTable via contexte.
 * @returns ColumnDef<Task>[] - Les colonnes du tableau
 */
export function getTaskColumns(): ColumnDef<Task>[] {
  return [
    {
      id: "drag",
      header: "",
      cell: ({ row }) => <DragHandle id={row.original.id} />,
      size: 40,
      enableSorting: false,
    },
    {
      accessorKey: "title",
      header: "Titre",
      cell: ({ row }) => (
        <span className="font-medium">{row.original.title}</span>
      ),
    },
    {
      accessorKey: "status",
      header: "Statut",
      cell: ({ row }) => {
        const status = row.original.status;
        const label =
          TASK_STATUS_OPTIONS.find((opt) => opt.value === status)?.label ||
          status;
        const colorClass =
          TASK_STATUS_COLORS[status] || "bg-gray-100 text-gray-800";
        return <Badge className={colorClass}>{label}</Badge>;
      },
    },
    {
      accessorKey: "priority",
      header: "Priorité",
      cell: ({ row }) => {
        const priority = row.original.priority;
        const label =
          PRIORITY_OPTIONS.find((opt) => opt.value === priority)?.label ||
          priority;
        const colorClass =
          PRIORITY_COLORS[priority] || "bg-gray-100 text-gray-600";
        return <Badge className={colorClass}>{label}</Badge>;
      },
    },
    {
      id: "userStory",
      header: "User Story",
      cell: ({ row }) => {
        // Le DTO Task doit inclure `userStory?: { id: string; title: string }`
        const userStory = (row.original as any).userStory;
        return userStory?.title ? (
          <span>{userStory.title}</span>
        ) : (
          <span className="text-muted-foreground">—</span>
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
