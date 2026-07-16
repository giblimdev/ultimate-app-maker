// src/features/teams/hooks/use-team-store.ts
import { create } from "zustand";
import { arrayMove } from "@dnd-kit/sortable";
import { Team } from "@/lib/generated/prisma/client";

// 1. On définit le type sérialisé ici pour tout le monde
export type SerializedTeam = Omit<Team, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
};

interface TeamState {
  // 2. On utilise SerializedTeam[] au lieu de Team[]
  teams: SerializedTeam[];
  setTeams: (teams: SerializedTeam[]) => void;
  moveTeam: (activeId: string, overId: string) => SerializedTeam[];
  arrowMove: (teamId: string, direction: "up" | "down") => SerializedTeam[];
}

export const useTeamStore = create<TeamState>((set, get) => ({
  teams: [],

  setTeams: (teams) => {
    // Trier par displayOrder dès la réception
    const sorted = [...teams].sort((a, b) => a.displayOrder - b.displayOrder);
    set({ teams: sorted });
  },

  moveTeam: (activeId, overId) => {
    const currentTeams = get().teams;
    const oldIndex = currentTeams.findIndex((t) => t.id === activeId);
    const newIndex = currentTeams.findIndex((t) => t.id === overId);

    if (oldIndex === -1 || newIndex === -1) return currentTeams;

    const newTeams = arrayMove(currentTeams, oldIndex, newIndex);
    // Mettre à jour le displayOrder localement
    const updatedTeams = newTeams.map((t, idx) => ({
      ...t,
      displayOrder: idx,
    }));
    set({ teams: updatedTeams });
    return updatedTeams;
  },

  arrowMove: (teamId, direction) => {
    const currentTeams = get().teams;
    const index = currentTeams.findIndex((t) => t.id === teamId);

    if (index === -1) return currentTeams;

    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= currentTeams.length) return currentTeams;

    const newTeams = arrayMove(currentTeams, index, newIndex);
    const updatedTeams = newTeams.map((t, idx) => ({
      ...t,
      displayOrder: idx,
    }));
    set({ teams: updatedTeams });
    return updatedTeams;
  },
}));
