//
/*
 path: "stores/personaStore.ts",
    displayOrder: 15,
    role: "État global du module Persona",
    responsibilities: [
      "Stocker la liste des personas (pour un projet donné)",
      "setInitialData(personas) : hydratation SSR",
      "refresh(projectId) : recharge via getPersonas",
      "reorderPersonas(newOrder) : optimistic update avec snapshot",
      "moveUp(id) / moveDown(id) : swap local avec le voisin",
      "rollbackReorder() : restaure le snapshot si commitReorder échoue",
      "commitReorder() : appelle reorderPersonasAction puis vide le snapshot",
      "clear() : reset",
*/
import { create } from "zustand";
import { getPersonas } from "@/actions/persona/getPersonas";
import { reorderPersonasAction } from "@/actions/persona/reorderPersonas";
import type { Persona } from "@/features/persona/persona.types";

interface PersonaState {
  personas: Persona[];
  snapshot: Persona[] | null;
}

interface PersonaActions {
  setInitialData: (personas: Persona[]) => void;
  refresh: (projectId: string) => Promise<void>;
  applyReorder: (newOrder: Persona[]) => void; // aligné avec ProjectStore
  moveUp: (id: string) => Persona[] | null; // retourne le nouveau tableau ou null
  moveDown: (id: string) => Persona[] | null;
  commitReorder: (
    projectId: string,
    teamId: string,
    workspaceId: string,
  ) => Promise<void>;
  rollbackReorder: () => void;
  clear: () => void;
}

type PersonaStore = PersonaState & PersonaActions;

export const usePersonaStore = create<PersonaStore>((set, get) => ({
  personas: [],
  snapshot: null,

  setInitialData: (personas) => set({ personas, snapshot: null }),

  refresh: async (projectId) => {
    const data = await getPersonas(projectId);
    set({ personas: data, snapshot: null });
  },

  applyReorder: (newOrder) => {
    const current = get().personas;
    set({ personas: newOrder, snapshot: current });
  },

  moveUp: (id) => {
    const { personas } = get();
    const index = personas.findIndex((p) => p.id === id);
    if (index <= 0) return null;
    const newOrder = [...personas];
    [newOrder[index - 1], newOrder[index]] = [
      newOrder[index],
      newOrder[index - 1],
    ];
    get().applyReorder(newOrder);
    return newOrder;
  },

  moveDown: (id) => {
    const { personas } = get();
    const index = personas.findIndex((p) => p.id === id);
    if (index === -1 || index >= personas.length - 1) return null;
    const newOrder = [...personas];
    [newOrder[index], newOrder[index + 1]] = [
      newOrder[index + 1],
      newOrder[index],
    ];
    get().applyReorder(newOrder);
    return newOrder;
  },

  commitReorder: async (projectId, teamId, workspaceId) => {
    const { personas, snapshot } = get();
    if (!snapshot) return;
    try {
      const orderedIds = personas.map((p) => p.id);
      const result = await reorderPersonasAction({
        projectId,
        teamId,
        workspaceId,
        orderedIds,
      });
      if (!result.success)
        throw new Error(result.error || "Échec de la réorganisation");
      set({ snapshot: null });
    } catch (error) {
      if (snapshot) set({ personas: snapshot, snapshot: null });
      throw error;
    }
  },

  rollbackReorder: () => {
    const { snapshot } = get();
    if (snapshot) set({ personas: snapshot, snapshot: null });
  },

  clear: () => set({ personas: [], snapshot: null }),
}));
