//

/*
path: "components/crud/CrudTable.tsx",
    displayOrder: 21,
    role: "Tableau CRUD générique avec réorganisation optionnelle",
    responsibilities: [
      "Afficher DataTable avec les colonnes reçues",
      "Gérer loading / empty states",
      "Injecter dynamiquement la colonne actions via CrudActions (edit/delete/open)",
      "Si onReorder est fourni : envelopper les lignes dans DndContext + SortableContext (dnd-kit)",
      "Sur onDragEnd : calculer le nouvel ordre avec arrayMove et appeler onReorder(newData)",
    ],
    fonctionnement:
      "Wrapper de DataTable. Le DnD est conditionnel : si `onReorder` n'est pas fourni, CrudTable rend une table statique sans DndContext (comportement inchangé pour les modules sans réorganisation). Si `onReorder` est fourni, CrudTable gère lui-même DndContext/SortableContext/useSensor et appelle onReorder à chaque drop. `rowKey` est toujours obligatoire (que onReorder soit fourni ou non), pour garder une signature stable et éviter une branche conditionnelle sur sa présence. La colonne contenant DragHandle doit être définie par les columns reçues (ex: WorkspaceColumns) — CrudTable ne l'injecte pas, il fournit seulement le contexte DnD.",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: [
      "data: Workspace[]",
      "columns: ColumnDef<Workspace>[]",
      "loading: boolean",
      "rowKey: string  // toujours obligatoire, ex: 'id'",
      "onEdit: (row: Workspace) => void",
      "onDelete: (row: Workspace) => void",
      "onOpen?: (row: Workspace) => void  // optionnel, ",
      "onReorder?: (newData: Workspace[]) => void  // optionnel : active le DnD si fourni",
    ],
    imports: [
      "DataTable",
      "CrudActions",
      "CrudEmpty",
      "CrudLoading",
      "DndContext (dnd-kit)",
      "SortableContext (dnd-kit)",
      "useSensor, useSensors, PointerSensor (dnd-kit)",
      "arrayMove (dnd-kit/sortable)",
    ],
    exports: [""],

    sideEffects: [],
    status: "a_creer",
    note: "la logique DnD est désormais entièrement portée par CrudTable.",
    type: "generic",
  },

*/

// components/crud/CrudTable.tsx

import { useMemo, useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/table/DataTable";
import { CrudActions } from "@/components/crud/CrudActions";
import { CrudLoading } from "@/components/crud/CrudLoading";
import { CrudEmpty } from "@/components/crud/CrudEmpty";

interface CrudTableProps<TData> {
  /** Données à afficher */
  data: TData[];
  /** Définition des colonnes (sans la colonne actions) */
  columns: ColumnDef<TData>[];
  /** État de chargement */
  loading: boolean;
  /** Clé unique pour identifier chaque ligne (ex: 'id') */
  rowKey: keyof TData;
  /** Callback pour l'édition */
  onEdit: (row: TData) => void;
  /** Callback pour la suppression */
  onDelete: (row: TData) => void;
  /** Callback pour l'ouverture (optionnel) */
  onOpen?: (row: TData) => void;
  /** Callback pour la réorganisation (optionnel) – active le DnD */
  onReorder?: (newData: TData[]) => void;
  /** Callback pour déplacer l'élément vers le haut (optionnel) */
  onMoveUp?: (row: TData) => void;
  /** Callback pour déplacer l'élément vers le bas (optionnel) */
  onMoveDown?: (row: TData) => void;
}

/**
 * Tableau CRUD générique avec réorganisation optionnelle.
 * - Ajoute automatiquement une colonne d'actions (CrudActions) à la fin.
 * - Gère les états de chargement (CrudLoading) et vide (CrudEmpty).
 * - Si onReorder est fourni, active le drag & drop (dnd-kit).
 */
export function CrudTable<TData extends Record<string, any>>({
  data,
  columns,
  loading,
  rowKey,
  onEdit,
  onDelete,
  onOpen,
  onReorder,
  onMoveUp,
  onMoveDown,
}: CrudTableProps<TData>) {
  // État local pour les données (nécessaire pour le DnD optimiste)
  const [localData, setLocalData] = useState(data);

  // Synchroniser localData avec data (quand les props changent)
  useMemo(() => {
    setLocalData(data);
  }, [data]);

  // Capteurs pour dnd-kit
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 }, // Évite le déclenchement accidentel
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // Ajouter la colonne d'actions à la fin des colonnes
  const tableColumns = useMemo(() => {
    const actionColumn: ColumnDef<TData> = {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <CrudActions
          onEdit={() => onEdit(row.original)}
          onDelete={() => onDelete(row.original)}
          onOpen={onOpen ? () => onOpen(row.original) : undefined}
          onMoveUp={onMoveUp ? () => onMoveUp(row.original) : undefined}
          onMoveDown={onMoveDown ? () => onMoveDown(row.original) : undefined}
        />
      ),
      size: 120,
    };
    return [...columns, actionColumn];
  }, [columns, onEdit, onDelete, onOpen, onMoveUp, onMoveDown]);

  // Gestionnaire de fin de drag
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = localData.findIndex(
        (item) => item[rowKey] === active.id,
      );
      const newIndex = localData.findIndex((item) => item[rowKey] === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        const newData = arrayMove(localData, oldIndex, newIndex);
        setLocalData(newData);
        onReorder?.(newData);
      }
    }
  };

  // Rendu du tableau avec ou sans DnD
  const renderTable = () => {
    // Si reorder est activé, on enveloppe dans DndContext
    if (onReorder) {
      return (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={localData.map((item) => item[rowKey])}
            strategy={verticalListSortingStrategy}
          >
            <DataTable
              data={localData}
              columns={tableColumns}
              loading={loading}
            />
          </SortableContext>
        </DndContext>
      );
    }
    // Sinon tableau statique
    return (
      <DataTable data={localData} columns={tableColumns} loading={loading} />
    );
  };

  // Gestion des états
  if (loading) {
    return <CrudLoading rows={5} />;
  }

  if (data.length === 0) {
    return <CrudEmpty />;
  }

  return renderTable();
}
