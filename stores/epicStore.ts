// stores/epicStore.ts

import { create } from "zustand";
import type { Epic } from "@/features/epic/epic.types";

interface EpicStore {
  /** Liste des epics */
  epics: Epic[];
  /** Snapshot pour rollback en cas d'échec de persistance */
  snapshot: Epic[] | null;
  /** État de chargement */
  isLoading: boolean;
  /** Erreur éventuelle */
  error: string | null;

  /** Hydratation depuis les données SSR */
  setInitialData: (epics: Epic[]) => void;
  /** Mise à jour optimiste locale (DnD) */
  applyReorder: (newOrder: Epic[]) => void;
  /** Rollback vers le snapshot */
  rollbackReorder: () => void;
  /** Reset complet du store */
  clear: () => void;

  /** Déplacer un élément vers le haut (swap local) – retourne le nouveau tableau ou null */
  moveUp: (id: string) => Epic[] | null;
  /** Déplacer un élément vers le bas (swap local) – retourne le nouveau tableau ou null */
  moveDown: (id: string) => Epic[] | null;
}

/**
 * Store Zustand pour la gestion des epics d'un projet.
 * Stocke la liste, gère les updates optimistes et le rollback.
 * Les appels serveur (refresh, commitReorder) sont gérés par le composant parent.
 */
export const useEpicStore = create<EpicStore>((set, get) => ({
  epics: [],
  snapshot: null,
  isLoading: false,
  error: null,

  setInitialData: (epics) =>
    set({ epics, snapshot: null, error: null, isLoading: false }),

  applyReorder: (newOrder) => {
    const { epics } = get();
    // Sauvegarder le snapshot si ce n'est pas déjà fait
    if (!get().snapshot) {
      set({ snapshot: epics });
    }
    set({ epics: newOrder });
  },

  rollbackReorder: () => {
    const { snapshot } = get();
    if (snapshot) {
      set({ epics: snapshot, snapshot: null });
    }
  },

  clear: () =>
    set({ epics: [], snapshot: null, isLoading: false, error: null }),

  // Déplacer vers le haut : swap avec le précédent
  moveUp: (id) => {
    const { epics } = get();
    const index = epics.findIndex((e) => e.id === id);
    if (index <= 0) return null;

    const newOrder = [...epics];
    [newOrder[index - 1], newOrder[index]] = [
      newOrder[index],
      newOrder[index - 1],
    ];

    get().applyReorder(newOrder);
    return newOrder;
  },

  // Déplacer vers le bas : swap avec le suivant
  moveDown: (id) => {
    const { epics } = get();
    const index = epics.findIndex((e) => e.id === id);
    if (index === -1 || index >= epics.length - 1) return null;

    const newOrder = [...epics];
    [newOrder[index], newOrder[index + 1]] = [
      newOrder[index + 1],
      newOrder[index],
    ];

    get().applyReorder(newOrder);
    return newOrder;
  },
}));
