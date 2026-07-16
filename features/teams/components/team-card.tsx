// src/features/teams/components/team-card.tsx
"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ChevronUp,
  ChevronDown,
  GripVertical,
  Trash2,
  Pencil,
} from "lucide-react";
import { toast } from "sonner";

// Import du type SerializedTeam depuis le store
import { useTeamStore, SerializedTeam } from "../hooks/use-team-store";
import { deleteTeam, reorderTeams } from "../actions/team-actions";
import { TeamForm } from "./team-form";

// Composants UI Shadcn pour la modale
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function TeamCard({ team }: { team: SerializedTeam }) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { arrowMove } = useTeamStore();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: team.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleArrow = async (direction: "up" | "down") => {
    const newTeams = arrowMove(team.id, direction);
    await reorderTeams({
      items: newTeams.map((t, i) => ({ id: t.id, displayOrder: i })),
    });
  };

  const handleDelete = async () => {
    toast.loading("Suppression...");
    const res = await deleteTeam({ id: team.id });
    if (res?.data?.success) toast.success("Équipe supprimée");
    else toast.error("Erreur de suppression");
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="border p-4 rounded-lg shadow-sm bg-white flex flex-col gap-2 w-full"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-gray-800">{team.name}</h3>
          <p className="text-xs text-gray-500">{team.teamType}</p>
        </div>

        {/* Poignée de Drag */}
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab text-gray-400 hover:text-gray-600"
        >
          <GripVertical size={16} />
        </button>
      </div>

      <p className="text-sm text-gray-500 line-clamp-2 flex-1">
        {team.description || "Aucune description"}
      </p>

      <div className="flex justify-between items-center mt-4 border-t pt-2">
        {/* Actions CRUD : Édition */}
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogTrigger asChild>
            <button className="text-xs text-blue-500 hover:underline flex items-center gap-1">
              <Pencil size={14} /> Éditer
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Modifier : {team.name}</DialogTitle>
            </DialogHeader>
            <div className="pt-4">
              {/* On utilise "as any" ici car TeamForm s'attend au type Prisma natif (avec des Date), 
                  mais ça n'empêchera pas le formulaire de fonctionner puisqu'il n'utilise pas les dates. */}
              <TeamForm
                team={team as any}
                onSuccess={() => setIsEditOpen(false)}
              />
            </div>
          </DialogContent>
        </Dialog>

        <div className="flex items-center gap-2">
          {/* Bouton Supprimer */}
          <button
            onClick={handleDelete}
            className="text-gray-400 hover:text-red-500 p-1"
          >
            <Trash2 size={16} />
          </button>

          {/* Tri par flèches */}
          <div className="flex gap-1 border-l pl-2 ml-1">
            <button
              onClick={() => handleArrow("up")}
              className="p-1 hover:bg-gray-100 rounded text-gray-500"
            >
              <ChevronUp size={16} />
            </button>
            <button
              onClick={() => handleArrow("down")}
              className="p-1 hover:bg-gray-100 rounded text-gray-500"
            >
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
