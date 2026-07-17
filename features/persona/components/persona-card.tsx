"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  Pencil,
  Trash2,
  UserCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { PersonaItem } from "../hooks/use-persona-store"; // <-- Import du type depuis le store

interface PersonaCardProps {
  persona: PersonaItem;
  onEdit: (persona: PersonaItem) => void;
  onDelete: (id: string) => void;
}

export function PersonaCard({ persona, onEdit, onDelete }: PersonaCardProps) {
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

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-background border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
    >
      <div className="flex justify-between items-start">
        {/* Poignée de Drag & Drop */}
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground p-1 -ml-1"
        >
          <GripVertical className="w-5 h-5" />
        </button>

        {/* Badge Actif / Inactif */}
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1 ${
            persona.isActive
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {persona.isActive ? (
            <CheckCircle2 className="w-3 h-3" />
          ) : (
            <XCircle className="w-3 h-3" />
          )}
          {persona.isActive ? "Actif" : "Inactif"}
        </span>
      </div>

      {/* Rôle du Persona */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <UserCircle className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-bold text-gray-900">{persona.role}</h3>
        </div>

        {/* Liste des besoins */}
        <div className="mt-2">
          <p className="text-xs font-medium text-muted-foreground uppercase mb-1">
            Besoins
          </p>
          {persona.besoins && persona.besoins.length > 0 ? (
            <ul className="space-y-1">
              {persona.besoins.map((besoin, index) => (
                <li
                  key={index}
                  className="text-sm text-muted-foreground flex items-start gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                  {besoin}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground italic">
              Aucun besoin défini
            </p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end items-center gap-2 pt-4 border-t border-border">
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
