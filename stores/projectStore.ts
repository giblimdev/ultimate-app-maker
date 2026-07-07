//

/*
 path: "stores/projectStore.ts",
    displayOrder: 15,
    role: "État global du module Project",
    responsibilities: [
      "Stocker la liste des projets (pour une équipe donnée)",
      "setInitialData(projects) : hydratation SSR",
      "refresh(teamId) : recharge via getProjects",
      "reorderProjects(newOrder) : optimistic update avec snapshot",
      "moveUp(id) / moveDown(id) : swap local avec le voisin",
      "rollbackReorder() : restaure le snapshot si commitReorder échoue",
      "commitReorder() : appelle reorderProjectsAction puis vide le snapshot",
      "clear() : reset",
    ],
    fonctionnement: "Store Zustand.",
    useby: ["features/project/components/ProjectPage.tsx"],
    props: ["Aucune"],
    imports: ["create (zustand)", "Project (type)", "getProjects (action)", "reorderProjectsAction"],
    exports: ["useProjectStore"],
    sideEffects: [],
    status: "to-dev",
    note: "Similaire à workspaceStore et teamStore.",
    type: "store",
*/
// stores/projectStore.ts

import { create } from "zustand";
import type { Project } from "@/features/project/project.types";

interface ProjectStore {
  /** Liste des projets */
  projects: Project[];
  /** Snapshot pour rollback en cas d'échec de persistance */
  snapshot: Project[] | null;
  /** État de chargement */
  isLoading: boolean;
  /** Erreur éventuelle */
  error: string | null;

  /** Hydratation depuis les données SSR */
  setInitialData: (projects: Project[]) => void;
  /** Mise à jour optimiste locale (DnD) */
  applyReorder: (newOrder: Project[]) => void;
  /** Rollback vers le snapshot */
  rollbackReorder: () => void;
  /** Reset complet du store */
  clear: () => void;

  /** Déplacer un élément vers le haut (swap local) – retourne le nouveau tableau ou null */
  moveUp: (id: string) => Project[] | null;
  /** Déplacer un élément vers le bas (swap local) – retourne le nouveau tableau ou null */
  moveDown: (id: string) => Project[] | null;
}

/**
 * Store Zustand pour la gestion des projets d'une équipe.
 * Stocke la liste, gère les updates optimistes et le rollback.
 * Les appels serveur (refresh, commitReorder) sont gérés par le composant parent.
 */
export const useProjectStore = create<ProjectStore>((set, get) => ({
  projects: [],
  snapshot: null,
  isLoading: false,
  error: null,

  setInitialData: (projects) =>
    set({ projects, snapshot: null, error: null, isLoading: false }),

  applyReorder: (newOrder) => {
    const { projects } = get();
    // Sauvegarder le snapshot si ce n'est pas déjà fait
    if (!get().snapshot) {
      set({ snapshot: projects });
    }
    set({ projects: newOrder });
  },

  rollbackReorder: () => {
    const { snapshot } = get();
    if (snapshot) {
      set({ projects: snapshot, snapshot: null });
    }
  },

  clear: () =>
    set({ projects: [], snapshot: null, isLoading: false, error: null }),

  // Déplacer vers le haut : swap avec le précédent
  moveUp: (id) => {
    const { projects } = get();
    const index = projects.findIndex((p) => p.id === id);
    if (index <= 0) return null;

    const newOrder = [...projects];
    [newOrder[index - 1], newOrder[index]] = [
      newOrder[index],
      newOrder[index - 1],
    ];

    get().applyReorder(newOrder);
    return newOrder;
  },

  // Déplacer vers le bas : swap avec le suivant
  moveDown: (id) => {
    const { projects } = get();
    const index = projects.findIndex((p) => p.id === id);
    if (index === -1 || index >= projects.length - 1) return null;

    const newOrder = [...projects];
    [newOrder[index], newOrder[index + 1]] = [
      newOrder[index + 1],
      newOrder[index],
    ];

    get().applyReorder(newOrder);
    return newOrder;
  },
}));
