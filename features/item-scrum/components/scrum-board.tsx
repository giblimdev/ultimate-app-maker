"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import { updateItemStatus } from "../actions/item-scrum-actions";
import { ItemForm } from "./item-form";
import { Plus, GripVertical, Pencil } from "lucide-react";

// Définition des colonnes du Kanban
const COLUMNS = [
  { id: "TODO", title: "À faire" },
  { id: "IN_PROGRESS", title: "En cours" },
  { id: "REVIEW", title: "En revue" },
  { id: "DONE", title: "Terminé" },
];

interface ScrumItem {
  id: string;
  name: string;
  status: string | null;
  type: string;
  priority: string | null;
}

interface ScrumBoardProps {
  initialItems: ScrumItem[];
  allItems: any[]; // Tous les items (pour le formulaire et ses parents)
  projectId: string;
}

export function ScrumBoard({
  initialItems,
  allItems,
  projectId,
}: ScrumBoardProps) {
  const [items, setItems] = useState(initialItems);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<any | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const newStatus = over.id as string;
    const itemId = active.id as string;

    // Optimistic UI : on met à jour localement immédiatement
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, status: newStatus } : item,
      ),
    );

    // Appel Serveur pour persister le changement de statut
    try {
      await updateItemStatus({ id: itemId, status: newStatus });
    } catch (error) {
      console.error("Erreur lors de la mise à jour du statut:", error);
    }
  };

  // Callback appelé après la création réussie d'un item
  const handleItemCreated = (newItem: any) => {
    if (newItem.type === "TASK" || newItem.type === "USERSTORY") {
      setItems((prev) => [...prev, newItem]);
    }
    setIsFormOpen(false);
  };

  // Callback appelé après la mise à jour d'un item
  const handleItemUpdated = (updatedItem: any) => {
    setItems((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)),
    );
    setIsFormOpen(false);
    setItemToEdit(null);
  };

  // Ouvrir le formulaire en mode édition
  const handleEdit = (item: ScrumItem) => {
    setItemToEdit(item);
    setIsFormOpen(true);
  };

  // Ouvrir le formulaire en mode création
  const handleAdd = () => {
    setItemToEdit(null);
    setIsFormOpen(true);
  };

  return (
    <div className="relative">
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {COLUMNS.map((col) => {
            const colItems = items.filter((item) => item.status === col.id);
            return (
              <DroppableColumn
                key={col.id}
                column={col}
                items={colItems}
                onAddClick={handleAdd}
                onEditItem={handleEdit}
              />
            );
          })}
        </div>
      </DndContext>

      {/* Affichage du Modal d'ajout/édition d'item */}
      {isFormOpen && (
        <ItemForm
          projectId={projectId}
          items={allItems}
          onClose={() => {
            setIsFormOpen(false);
            setItemToEdit(null);
          }}
          onItemCreated={handleItemCreated}
          onItemUpdated={handleItemUpdated}
          itemToEdit={itemToEdit}
        />
      )}
    </div>
  );
}

// Composant Colonne Droppable
function DroppableColumn({
  column,
  items,
  onAddClick,
  onEditItem,
}: {
  column: { id: string; title: string };
  items: ScrumItem[];
  onAddClick: () => void;
  onEditItem: (item: ScrumItem) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div
      ref={setNodeRef}
      className={`bg-muted/40 rounded-xl p-3 min-h-[200px] transition-colors ${isOver ? "ring-2 ring-primary" : ""}`}
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-sm">{column.title}</h3>
        <span className="text-xs bg-background px-2 py-0.5 rounded-full">
          {items.length}
        </span>
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <DraggableCard key={item.id} item={item} onEdit={onEditItem} />
        ))}

        {/* Bouton d'ajout qui ouvre le modal */}
        <button
          onClick={onAddClick}
          className="w-full mt-2 text-xs text-muted-foreground hover:text-foreground flex items-center justify-center gap-1 py-2 border border-dashed border-border rounded-lg hover:bg-background transition-colors"
        >
          <Plus className="w-3 h-3" /> Ajouter
        </button>
      </div>
    </div>
  );
}

// Composant Carte Draggable
function DraggableCard({
  item,
  onEdit,
}: {
  item: ScrumItem;
  onEdit: (item: ScrumItem) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: item.id });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  const priorityColors: Record<string, string> = {
    LOW: "bg-gray-100 text-gray-600",
    MEDIUM: "bg-blue-100 text-blue-600",
    HIGH: "bg-orange-100 text-orange-600",
    CRITICAL: "bg-red-100 text-red-600",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`group bg-background border border-border rounded-lg p-3 shadow-sm cursor-grab active:cursor-grabbing relative ${isDragging ? "opacity-50" : ""}`}
    >
      <div className="flex justify-between items-start mb-1">
        <span className="text-[10px] font-mono uppercase text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
          {item.type === "USERSTORY" ? "US" : item.type}
        </span>

        {/* Bouton d'édition qui apparaît au survol */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(item);
          }}
          className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-primary transition-opacity cursor-pointer"
        >
          <Pencil className="w-3 h-3" />
        </button>
      </div>

      <p className="text-sm font-medium pr-6">{item.name}</p>

      {item.priority && (
        <span
          className={`mt-2 inline-block text-[10px] px-2 py-0.5 rounded-full font-medium ${priorityColors[item.priority]}`}
        >
          {item.priority}
        </span>
      )}
    </div>
  );
}
