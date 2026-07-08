//

/*
path: "components/persona/PersonaColumns.tsx",
    displayOrder: 4,
    role: "Définition des colonnes du tableau",
    responsibilities: [
      "Définir les colonnes : drag handle, nom, slug, description (tronquée), date de création",
      "NE PAS définir la colonne actions (edit/delete/move) : c'est CrudTable qui l'injecte",
    ],
    fonctionnement:
      "Fonction pure getPersonaColumns() retournant ColumnDef<Persona>[].",
    useby: ["features/persona/components/PersonaPage.tsx"],
    props: ["Aucune"],
    imports: [
      "ColumnDef (tanstack)",
      "DragHandle",
      "format (date-fns)",
      "Badge (ui)",
    ],
    exports: ["getPersonaColumns"],
    sideEffects: [],
    status: "to-dev",
    note: "La colonne drag handle ne doit PAS instancier ses propres listeners.", 
    type: "component",
*/
// components/persona/PersonaColumns.tsx

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { DragHandle as DragHandleComponent } from "@/components/crud/DragHandle";
import type { Persona } from "@/features/persona/persona.types";

/**
 * Définition des colonnes du tableau des personas.
 * Fonction pure, sans callback, car les actions (edit/delete/reorder) sont gérées par CrudTable.
 * @returns {ColumnDef<Persona>[]} Colonnes pour le tableau
 */
export function getPersonaColumns(): ColumnDef<Persona>[] {
  return [
    // Colonne de réorganisation (drag handle)
    {
      id: "drag",
      header: "",
      cell: ({ row }) => <DragHandleComponent id={row.original.id} />,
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
    // Description (tronquée à 60 caractères)
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => {
        const desc = row.original.description;
        return desc ? desc.slice(0, 60) + (desc.length > 60 ? "…" : "") : "—";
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