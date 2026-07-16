"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { ItemTreeView } from "./item-tree-view";
import { ItemForm } from "./item-form";
import { Plus } from "lucide-react";
import {
  updateItemParent,
  deleteItemScrum,
} from "../actions/item-scrum-actions";

interface ItemScrumManagerProps {
  initialItems: any[];
  projectId: string;
}

export function ItemScrumManager({
  initialItems,
  projectId,
}: ItemScrumManagerProps) {
  const [items, setItems] = useState(initialItems);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // State pour gérer si on crée ou si on édite
  const [itemToEdit, setItemToEdit] = useState<any | null>(null);
  const [formConfig, setFormConfig] = useState<{
    type: "EPIC" | "USERSTORY" | "TASK";
    parentId: string | null;
  }>({ type: "EPIC", parentId: null });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  // --- Create ---
  const handleAddRoot = () => {
    setItemToEdit(null);
    setFormConfig({ type: "EPIC", parentId: null });
    setIsFormOpen(true);
  };

  const handleAddChild = (parentId: string, type: "USERSTORY" | "TASK") => {
    setItemToEdit(null);
    setFormConfig({ type, parentId });
    setIsFormOpen(true);
  };

  const handleItemCreated = (newItem: any) => {
    setItems((prev) => [...prev, newItem]);
    setIsFormOpen(false);
  };

  // --- Update ---
  const handleEditItem = (item: any) => {
    setItemToEdit(item);
    setIsFormOpen(true);
  };

  const handleItemUpdated = (updatedItem: any) => {
    setItems((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)),
    );
    setIsFormOpen(false);
    setItemToEdit(null);
  };

  // --- Delete ---
  const handleDeleteItem = async (id: string) => {
    if (
      !confirm(
        "Voulez-vous vraiment supprimer cet item ? Ses enfants deviendront des Epics.",
      )
    )
      return;

    // Optimistic UI : on retire l'item localement
    // Note: pour faire parfait, il faudrait aussi updater les enfants pour qu'ils deviennent des Epics localement
    setItems((prev) => prev.filter((item) => item.id !== id));

    try {
      await deleteItemScrum({ id });
    } catch (error) {
      console.error("Erreur suppression:", error);
      // En cas d'erreur, on pourrait recharger les données
    }
  };

  // --- DnD (Changer le parent) ---
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const draggedItemId = active.id as string;
    const targetId = over.id as string;

    const targetItem = items.find((i) => i.id === targetId);
    if (!targetItem) return;

    const newType = targetItem.type === "EPIC" ? "USERSTORY" : "TASK";

    setItems((prev) =>
      prev.map((item) =>
        item.id === draggedItemId
          ? { ...item, parentId: targetId, type: newType }
          : item,
      ),
    );

    try {
      await updateItemParent({ itemId: draggedItemId, newParentId: targetId });
    } catch (error) {
      console.error("Erreur lors du déplacement:", error);
      setItems(initialItems);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-lg">Backlog Hiérarchique</h2>
        <button
          onClick={handleAddRoot}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Nouvel Epic
        </button>
      </div>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="bg-background border border-border rounded-xl p-4 min-h-[200px]">
          <ItemTreeView
            items={items}
            onAddChild={handleAddChild}
            onEditItem={handleEditItem}
            onDeleteItem={handleDeleteItem}
          />
        </div>
      </DndContext>

      {isFormOpen && (
        <ItemForm
          projectId={projectId}
          items={items}
          onClose={() => {
            setIsFormOpen(false);
            setItemToEdit(null);
          }}
          onItemCreated={handleItemCreated}
          onItemUpdated={handleItemUpdated}
          defaultType={formConfig.type}
          defaultParentId={formConfig.parentId}
          itemToEdit={itemToEdit}
        />
      )}
    </div>
  );
}
