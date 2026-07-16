// src/components/shared/sortable-context.tsx
"use client";

import { ReactNode } from "react";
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
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  rectSortingStrategy,
} from "@dnd-kit/sortable";

interface SortableWrapperProps {
  items: (string | number)[];
  onDragEnd: (event: DragEndEvent) => void;
  strategy?: "vertical" | "rect";
  children: ReactNode;
}

export function SortableWrapper({
  items,
  onDragEnd,
  strategy = "vertical",
  children,
}: SortableWrapperProps) {
  // Configuration des capteurs (distance de 8px pour éviter le drag au simple clic sur un bouton)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const sortingStrategy =
    strategy === "rect" ? rectSortingStrategy : verticalListSortingStrategy;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
    >
      <SortableContext items={items} strategy={sortingStrategy}>
        {children}
      </SortableContext>
    </DndContext>
  );
}
