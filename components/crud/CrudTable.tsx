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
import { TreeView } from "@/components/crud/TreeView";
import { CardGrid } from "@/components/crud/CardGrid";
import { KanbanBoard } from "@/components/crud/KanbanBoard";
import type { ViewType } from "@/components/crud/ViewSelector";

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
  /** Callback pour la réorganisation (optionnel) – active le DnD pour la vue 'table' */
  onReorder?: (newData: TData[]) => void;
  /** Callback pour déplacer l'élément vers le haut (optionnel) */
  onMoveUp?: (row: TData) => void;
  /** Callback pour déplacer l'élément vers le bas (optionnel) */
  onMoveDown?: (row: TData) => void;
  /** Vue à afficher : 'table' (par défaut), 'card', 'kanban', 'tree' */
  view?: ViewType;
}

/**
 * Tableau CRUD générique avec réorganisation optionnelle (DnD) et vues alternatives.
 * - Vue 'table' : DataTable avec colonne d'actions injectée et DnD si onReorder est fourni.
 * - Vue 'card' : affichage en cartes (CardGrid).
 * - Vue 'kanban' : affichage en colonnes (KanbanBoard).
 * - Vue 'tree' : affichage hiérarchique (TreeView).
 * - Gère les états de chargement (CrudLoading) et vide (CrudEmpty).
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
  view = "table",
}: CrudTableProps<TData>) {
  // État local pour les données (nécessaire pour le DnD optimiste)
  const [localData, setLocalData] = useState(data);

  // Synchroniser localData avec data (quand les props changent)
  useMemo(() => {
    setLocalData(data);
  }, [data]);

  // Capteurs pour dnd-kit (utilisés uniquement en vue 'table' avec DnD)
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // Ajouter la colonne d'actions à la fin des colonnes (uniquement pour la vue 'table')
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

  // Gestionnaire de fin de drag (pour la vue 'table' avec DnD)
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

  // Fonction de rendu selon la vue
  const renderContent = () => {
    // Vue arborescence
    if (view === "tree") {
      return <TreeView data={localData} rowKey={rowKey as string} />;
    }

    // Vue cartes
    if (view === "card") {
      return <CardGrid data={localData} />;
    }

    // Vue kanban
    if (view === "kanban") {
      // Par défaut, on regroupe par rapport à la colonne 'status' si elle existe
      // On pourrait passer une prop groupBy, mais pour l'exemple on utilise 'status'
      const groupByKey = "status" as keyof TData;
      return <KanbanBoard data={localData} groupBy={groupByKey as string} />;
    }

    // Vue tableau (par défaut)
    // Si onReorder est fourni, on active le DnD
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

    // Tableau statique (sans DnD)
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

  return renderContent();
}
