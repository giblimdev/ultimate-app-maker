// src/features/teams/components/team-view.tsx
"use client";

import { useState, useEffect } from "react";
import { DragEndEvent } from "@dnd-kit/core";
import { LayoutGrid, List, FolderTree } from "lucide-react";

// 4. Import du type SerializedTeam depuis le store
import { useTeamStore, SerializedTeam } from "../hooks/use-team-store";
import { SortableWrapper } from "@/components/shared/sortable-context";
import { reorderTeams } from "../actions/team-actions";
import { TeamListItem } from "./team-list-item";
import { TeamCard } from "./team-card";
import { TeamTreeNode } from "./team-tree-node";
import { TeamForm } from "./team-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type ViewMode = "list" | "card" | "tree";

interface TeamViewProps {
  initialTeams: SerializedTeam[];
}

export function TeamView({ initialTeams }: TeamViewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const { teams, setTeams, moveTeam } = useTeamStore();

  useEffect(() => {
    setTeams(initialTeams);
  }, [initialTeams, setTeams]);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const updatedTeams = moveTeam(active.id as string, over.id as string);
      await reorderTeams({
        items: updatedTeams.map((t, i) => ({ id: t.id, displayOrder: i })),
      });
    }
  };

  const dndStrategy = viewMode === "card" ? "rect" : "vertical";

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between gap-4 p-2 bg-gray-50 rounded-lg border">
        <div className="flex gap-2">
          <Button
            variant={viewMode === "list" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            <List size={16} className="mr-2" /> Liste
          </Button>
          <Button
            variant={viewMode === "card" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("card")}
          >
            <LayoutGrid size={16} className="mr-2" /> Cartes
          </Button>
          <Button
            variant={viewMode === "tree" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("tree")}
          >
            <FolderTree size={16} className="mr-2" /> Arbre
          </Button>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button size="sm">+ Nouvelle équipe</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Créer une nouvelle équipe</DialogTitle>
            </DialogHeader>
            <div className="pt-4">
              <TeamForm onSuccess={() => setIsCreateOpen(false)} />
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <SortableWrapper
        items={teams.map((t) => t.id)}
        onDragEnd={handleDragEnd}
        strategy={dndStrategy}
      >
        {teams.length === 0 && (
          <div className="text-center py-10 text-gray-500 border-2 border-dashed rounded-lg">
            Aucune équipe. Cliquez sur &quot;+ Nouvelle équipe&quot; pour
            commencer.
          </div>
        )}

        {viewMode === "list" && (
          <div className="flex flex-col gap-2">
            {teams.map((team) => (
              <TeamListItem key={team.id} team={team} />
            ))}
          </div>
        )}

        {viewMode === "card" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {teams.map((team) => (
              <TeamCard key={team.id} team={team} />
            ))}
          </div>
        )}

        {viewMode === "tree" && (
          <div className="flex flex-col gap-2">
            {teams
              .filter((team) => !team.parentId)
              .map((rootTeam) => (
                <TeamTreeNode
                  key={rootTeam.id}
                  team={rootTeam}
                  allTeams={teams}
                />
              ))}
          </div>
        )}
      </SortableWrapper>
    </div>
  );
}
