"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Pencil, Trash2, UserCircle } from "lucide-react";
import { PersonaItem } from "../hooks/use-persona-store";

interface PersonaListItemProps {
  persona: PersonaItem;
  onEdit: (persona: PersonaItem) => void;
  onDelete: (id: string) => void;
}

export function PersonaListItem({
  persona,
  onEdit,
  onDelete,
}: PersonaListItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: persona.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  // Résumé des besoins pour la vue en ligne
  const besoinsSummary =
    persona.besoins && persona.besoins.length > 0
      ? persona.besoins.join(" • ")
      : "Aucun besoin défini";

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-4 p-4 border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
    >
      {/* Poignée de Drag & Drop */}
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground"
      >
        <GripVertical className="w-5 h-5" />
      </button>

      {/* Icône et Rôle */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <UserCircle className="w-5 h-5 text-primary shrink-0" />
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 truncate">
            {persona.role}
          </h3>
          <p className="text-xs text-muted-foreground truncate hidden md:block">
            {besoinsSummary}
          </p>
        </div>
      </div>

      {/* Statut Actif/Inactif */}
      <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground w-32">
        <span
          className={`w-2 h-2 rounded-full ${persona.isActive ? "bg-green-500" : "bg-gray-300"}`}
        />
        <span>{persona.isActive ? "Actif" : "Inactif"}</span>
      </div>

      {/* Compteur de besoins */}
      <div className="hidden lg:block text-xs text-muted-foreground w-24 text-center">
        {persona.besoins?.length || 0} besoin(s)
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(persona)}
          className="text-muted-foreground hover:text-primary transition-colors p-1"
          title="Modifier"
        >
          <Pencil className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(persona.id)}
          className="text-muted-foreground hover:text-red-600 transition-colors p-1"
          title="Supprimer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
