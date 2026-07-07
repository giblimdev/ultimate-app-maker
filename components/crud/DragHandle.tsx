// components/crud/DragHandle.tsx

/*
path: "components/crud/DragHandle.tsx",
    displayOrder: 26,
    role: "Poignée de glissement",
    responsibilities: ["Afficher une icône 'hamburger'", "Déclencher le drag"],
    fonctionnement:
      "Utilise useSortable de dnd-kit. Utilisé comme cellule dans WorkspaceColumns.",
    useby: ["features/workspace/components/WorkspaceColumns.tsx"],
    props: ["id: string"],
    imports: ["useSortable (dnd-kit)", "GripVertical (lucide-react)"],
    exports: [""],

    sideEffects: [],
    status: "a_creer",
    type: "generic",

*/
// components/crud/DragHandle.tsx

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";

interface DragHandleProps {
  /** Identifiant unique de l'élément (doit correspondre à la clé utilisée dans le contexte DnD) */
  id: string;
}

/**
 * Poignée de glissement pour les lignes sortables (drag & drop).
 * Utilise useSortable de dnd-kit pour gérer les interactions de glissement.
 * S'intègre directement avec DndContext / SortableContext.
 * Utilisé dans les colonnes de tableau pour permettre la réorganisation.
 */
export function DragHandle({ id }: DragHandleProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="cursor-grab text-muted-foreground hover:text-foreground"
    >
      <GripVertical className="h-4 w-4" />
    </div>
  );
}
