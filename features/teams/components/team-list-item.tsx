// src/features/teams/components/team-list-item.tsx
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

// 2. Import du type SerializedTeam depuis le store
import { useTeamStore, SerializedTeam } from "../hooks/use-team-store";
import { deleteTeam, reorderTeams } from "../actions/team-actions";
import { TeamForm } from "./team-form";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function TeamListItem({ team }: { team: SerializedTeam }) {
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
      className="flex items-center justify-between p-3 border rounded-md bg-white shadow-sm w-full mb-2"
    >
      <div className="flex items-center gap-3">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab text-gray-400 hover:text-gray-600"
        >
          <GripVertical size={18} />
        </button>
        <div>
          <h4 className="font-medium text-gray-800">{team.name}</h4>
          <p className="text-xs text-gray-500">{team.teamType}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex flex-col">
          <button
            onClick={() => handleArrow("up")}
            className="text-gray-400 hover:text-blue-500"
          >
            <ChevronUp size={16} />
          </button>
          <button
            onClick={() => handleArrow("down")}
            className="text-gray-400 hover:text-blue-500"
          >
            <ChevronDown size={16} />
          </button>
        </div>

        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogTrigger asChild>
            <button className="text-gray-400 hover:text-blue-500 p-1">
              <Pencil size={16} />
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Modifier : {team.name}</DialogTitle>
            </DialogHeader>
            <div className="pt-4">
              <TeamForm
                team={team as any}
                onSuccess={() => setIsEditOpen(false)}
              />
            </div>
          </DialogContent>
        </Dialog>

        <button
          onClick={handleDelete}
          className="text-gray-400 hover:text-red-500 p-1"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
