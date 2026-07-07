//

/*
path: "components/table/DataTable.tsx",
    displayOrder: 25,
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
    exports: [""],

    sideEffects: [],
    status: "a_creer",
    type: "generic",
*/
// components/table/DataTable.tsx

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps<TData, TValue> {
  /** Données à afficher */
  data: TData[];
  /** Définition des colonnes */
  columns: ColumnDef<TData, TValue>[];
  /** État de chargement (affiche un overlay ou des skeletons, à gérer par le parent) */
  loading?: boolean;
  /** Callback appelé lors du clic sur une ligne */
  onRowClick?: (row: TData) => void;
  /** Active la sélection des lignes (checkbox) */
  rowSelection?: boolean;
}

/**
 * Moteur de rendu de tableau générique basé sur TanStack Table.
 * - Ne connaît pas le métier (composant purement UI).
 * - Gère le rendu des colonnes, la sélection, le tri (configurable).
 * - Le chargement et les états vides sont gérés par le parent (CrudTable).
 */
export function DataTable<TData, TValue>({
  data,
  columns,
  loading = false,
  onRowClick,
  rowSelection = false,
}: DataTableProps<TData, TValue>) {
  // Ajouter une colonne de sélection si demandée
  const tableColumns = rowSelection
    ? [
        {
          id: "select",
          header: ({ table }) => (
            <input
              type="checkbox"
              checked={table.getIsAllRowsSelected()}
              onChange={table.getToggleAllRowsSelectedHandler()}
              className="h-4 w-4"
            />
          ),
          cell: ({ row }) => (
            <input
              type="checkbox"
              checked={row.getIsSelected()}
              onChange={row.getToggleSelectedHandler()}
              className="h-4 w-4"
            />
          ),
          size: 40,
        } as ColumnDef<TData, TValue>,
        ...columns,
      ]
    : columns;

  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    // La sélection est gérée via les checkbox, mais onRowClick peut coexister
  });

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} style={{ width: header.getSize() }}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                onClick={() => onRowClick?.(row.original)}
                className={onRowClick ? "cursor-pointer" : ""}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-24 text-center text-muted-foreground"
              >
                {loading ? "Chargement..." : "Aucune donnée"}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
