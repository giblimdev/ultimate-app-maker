//@/stores.workspaceStore.ts

/*
path: "stores/workspaceStore.ts",
    displayOrder: 15,
    role: "État global du module Workspace",
    responsibilities: [
      "Stocker la liste des workspaces",
      "setInitialData(workspaces) : hydratation depuis le SSR",
      "refresh() : recharge via getWorkspaces (action)",
      "reorderWorkspaces(newOrder) : optimistic update avec snapshot",
      "rollbackReorder() : restaure le snapshot si l'action serveur échoue",
      "commitReorder() : appelle actions/reorderWorkspaces puis vide le snapshot",
      "clear() : reset du store (ex: logout)",
    ],
    fonctionnement:
      "Store Zustand. Le snapshot est stocké en mémoire (pas persisté) pour permettre le rollback synchrone en cas d'échec de la Server Action.",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: ["Aucune"],
    imports: [
      "create (zustand)",
      "Workspace (type)",
      "getWorkspaces (action)",
      "reorderWorkspaces (action)",
    ],
    sideEffects: [],
    status: "a_creer",
    type: "store",
*/
// stores/workspaceStore.ts

import { create } from "zustand";
import type { Workspace } from "@/features/workspace/workspace.types";
import { getWorkspaces } from "@/actions/workspace/getWorkspaces";
import { reorderWorkspacesAction } from "@/actions/workspace/reorderWorkspaces";

interface WorkspaceState {
  // Données
  workspaces: Workspace[];
  isLoading: boolean;
  error: string | null;

  // Snapshot pour rollback (optimistic update)
  snapshot: Workspace[] | null;

  // Actions
  setInitialData: (workspaces: Workspace[]) => void;
  refresh: () => Promise<void>;
  reorderWorkspaces: (newOrder: Workspace[]) => void;
  rollbackReorder: () => void;
  commitReorder: () => Promise<void>;
  clear: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  // État initial
  workspaces: [],
  isLoading: false,
  error: null,
  snapshot: null,

  /**
   * Hydrate le store avec les données du SSR.
   */
  setInitialData: (workspaces: Workspace[]) => {
    set({ workspaces, isLoading: false, error: null, snapshot: null });
  },

  /**
   * Rafraîchit la liste depuis le serveur.
   */
  refresh: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await getWorkspaces();
      set({ workspaces: data, isLoading: false, snapshot: null });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "Erreur lors du rafraîchissement",
        isLoading: false,
      });
    }
  },

  /**
   * Réorganise les workspaces (optimistic update).
   * Sauvegarde un snapshot pour permettre un rollback en cas d'échec.
   */
  reorderWorkspaces: (newOrder: Workspace[]) => {
    const currentWorkspaces = get().workspaces;
    set({
      snapshot: currentWorkspaces, // Sauvegarde l'état actuel
      workspaces: newOrder,
    });
  },

  /**
   * Annule la réorganisation et restaure le snapshot.
   */
  rollbackReorder: () => {
    const snapshot = get().snapshot;
    if (snapshot) {
      set({ workspaces: snapshot, snapshot: null });
    }
  },

  /**
   * Persiste le nouvel ordre sur le serveur.
   * Si l'appel échoue, restaure le snapshot.
   */
  commitReorder: async () => {
    const { workspaces, snapshot } = get();
    if (!workspaces.length) return;

    // Récupérer la liste des IDs dans l'ordre actuel
    const orderedIds = workspaces.map((w) => w.id);

    try {
      const result = await reorderWorkspacesAction(orderedIds);
      if (!result.success) {
        throw new Error(result.error || "Erreur lors de la réorganisation");
      }
      // Succès : vider le snapshot
      set({ snapshot: null });
    } catch (error) {
      // Échec : rollback
      console.error("Erreur commitReorder:", error);
      if (snapshot) {
        set({ workspaces: snapshot, snapshot: null });
      }
      throw error; // Propager pour que l'UI puisse gérer l'erreur
    }
  },

  /**
   * Réinitialise le store (ex: déconnexion).
   */
  clear: () => {
    set({ workspaces: [], isLoading: false, error: null, snapshot: null });
  },

  /**
   * Setter pour l'état de chargement (utilisation optionnelle).
   */
  setLoading: (isLoading: boolean) => set({ isLoading }),

  /**
   * Setter pour l'erreur (utilisation optionnelle).
   */
  setError: (error: string | null) => set({ error }),
}));
