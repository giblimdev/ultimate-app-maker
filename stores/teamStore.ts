//

/*
path: "stores/teamStore.ts",
    displayOrder: 15,
    role: "État global du module Team (identique à workspaceStore)",
    responsibilities: [
      "Stocker la liste des équipes (pour un workspace donné)",
      "setInitialData(teams) : hydratation SSR",
      "refresh(workspaceId) : recharge via getTeams",
      "reorderTeams(newOrder) : optimistic update avec snapshot (utilisé par le DnD)",
      "moveUp(id) / moveDown(id) : swap local avec le voisin direct dans le tableau trié, puis appelle reorderTeams(newOrder) en interne — chemin partagé avec le DnD",
      "rollbackReorder() : restaure le snapshot si commitReorder échoue",
      "commitReorder() : appelle reorderTeamsAction puis vide le snapshot",
      "clear() : reset",
    ],
    fonctionnement: "Store Zustand (déjà utilisé pour workspaceStore).",
    useby: ["features/team/components/TeamPage.tsx"],
    props: ["Aucune"],
    imports: [
      "create (zustand) (existant)",
      "Team (type)",
      "getTeams (action)",
      "reorderTeamsAction (action)",
    ],
    exports: ["useTeamStore"],
    sideEffects: [],
    status: "to-dev",
    note: "moveUp/moveDown sont de simples wrappers autour de reorderTeams : ils ne dupliquent pas la logique de persistance, ils ne font que recalculer le nouvel ordre local avant de la déclencher.",
    type: "store",
    */
// stores/teamStore.ts
// stores/teamStore.ts

import { create } from "zustand";
import type { Team } from "@/features/team/team.types";

interface TeamStore {
  teams: Team[];
  snapshot: Team[] | null;
  isLoading: boolean;
  error: string | null;

  setInitialData: (teams: Team[]) => void;
  applyReorder: (newOrder: Team[]) => void;
  rollbackReorder: () => void;
  clear: () => void;

  // Les actions suivantes déclenchent un reorder local **et** retournent le nouveau tableau
  // pour que le composant parent puisse le persister.
  moveUp: (id: string) => Team[] | null;
  moveDown: (id: string) => Team[] | null;
}

export const useTeamStore = create<TeamStore>((set, get) => ({
  teams: [],
  snapshot: null,
  isLoading: false,
  error: null,

  setInitialData: (teams) => set({ teams, snapshot: null, error: null }),

  applyReorder: (newOrder) => {
    const { teams } = get();
    if (!get().snapshot) set({ snapshot: teams });
    set({ teams: newOrder });
  },

  rollbackReorder: () => {
    const { snapshot } = get();
    if (snapshot) {
      set({ teams: snapshot, snapshot: null });
    }
  },

  clear: () =>
    set({ teams: [], snapshot: null, isLoading: false, error: null }),

  // moveUp : effectue le swap local et retourne le nouveau tableau (ou null si impossible)
  moveUp: (id) => {
    const { teams } = get();
    const index = teams.findIndex((t) => t.id === id);
    if (index <= 0) return null;

    const newOrder = [...teams];
    [newOrder[index - 1], newOrder[index]] = [
      newOrder[index],
      newOrder[index - 1],
    ];

    // Application optimiste
    get().applyReorder(newOrder);
    return newOrder;
  },

  moveDown: (id) => {
    const { teams } = get();
    const index = teams.findIndex((t) => t.id === id);
    if (index === -1 || index >= teams.length - 1) return null;

    const newOrder = [...teams];
    [newOrder[index], newOrder[index + 1]] = [
      newOrder[index + 1],
      newOrder[index],
    ];

    get().applyReorder(newOrder);
    return newOrder;
  },
}));
