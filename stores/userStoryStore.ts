//

/*

 path: "stores/userStoryStore.ts",
    displayOrder: 18,
    role: "État global du module UserStory",
    responsibilities: [
      "Stocker la liste des user stories (pour un projet ou un epic)",
      "setInitialData, applyReorder, rollbackReorder, moveUp, moveDown, clear",
    ],
    fonctionnement: "Store Zustand.",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: ["Aucune"],
    imports: ["create (zustand)", "UserStory (type)"],
    exports: ["useUserStoryStore"],
    sideEffects: [],
    status: "to-dev",
    type: "store",

    */
import { create } from "zustand";
import { getUserStories } from "@/actions/userStory/getUserStories";
import { reorderUserStoriesAction } from "@/actions/userStory/reorderUserStories";
import type { UserStory } from "@/features/user-story/user-story.types";

interface UserStoryState {
  /** Liste des user stories pour le projet/épic courant */
  userStories: UserStory[];
  /** Snapshot pour le rollback en cas d'échec de réorganisation */
  snapshot: UserStory[] | null;
}

interface UserStoryActions {
  /**
   * Hydrate le store avec les données SSR.
   * Appelé depuis UserStoryPage avec les données initiales.
   */
  setInitialData: (userStories: UserStory[]) => void;

  /**
   * Recharge les données depuis le serveur.
   * Utilisé après une modification externe ou pour un refresh manuel.
   */
  refresh: (projectId: string) => Promise<void>;

  /**
   * Met à jour l'ordre de manière optimiste (DnD manuel).
   * Sauvegarde un snapshot pour permettre un rollback.
   */
  applyReorder: (newOrder: UserStory[]) => void;

  /**
   * Déplace un élément vers le haut (swap avec le voisin).
   * @returns Le nouveau tableau ou null si le mouvement est impossible
   */
  moveUp: (id: string) => UserStory[] | null;

  /**
   * Déplace un élément vers le bas (swap avec le voisin).
   * @returns Le nouveau tableau ou null si le mouvement est impossible
   */
  moveDown: (id: string) => UserStory[] | null;

  /**
   * Persiste le nouvel ordre via la Server Action.
   * En cas d'échec, restaure le snapshot.
   */
  commitReorder: (
    projectId: string,
    teamId: string,
    workspaceId: string,
  ) => Promise<void>;

  /**
   * Annule la réorganisation et restaure le snapshot.
   */
  rollbackReorder: () => void;

  /**
   * Réinitialise le store (ex: déconnexion, changement de projet).
   */
  clear: () => void;
}

type UserStoryStore = UserStoryState & UserStoryActions;

/**
 * Store Zustand pour la gestion des user stories.
 * Gère l'état, les opérations CRUD et la réorganisation optimiste.
 */
export const useUserStoryStore = create<UserStoryStore>((set, get) => ({
  // État initial
  userStories: [],
  snapshot: null,

  // Hydratation SSR
  setInitialData: (userStories) => {
    set({ userStories, snapshot: null });
  },

  // Rechargement des données
  refresh: async (projectId) => {
    const data = await getUserStories(projectId);
    set({ userStories: data, snapshot: null });
  },

  // Réorganisation optimiste (manuelle)
  applyReorder: (newOrder) => {
    const current = get().userStories;
    set({
      userStories: newOrder,
      snapshot: current, // Sauvegarde pour rollback
    });
  },

  // Déplacer vers le haut
  moveUp: (id) => {
    const { userStories } = get();
    const index = userStories.findIndex((u) => u.id === id);
    if (index <= 0) return null;

    const newOrder = [...userStories];
    [newOrder[index - 1], newOrder[index]] = [
      newOrder[index],
      newOrder[index - 1],
    ];
    get().applyReorder(newOrder);
    return newOrder;
  },

  // Déplacer vers le bas
  moveDown: (id) => {
    const { userStories } = get();
    const index = userStories.findIndex((u) => u.id === id);
    if (index === -1 || index >= userStories.length - 1) return null;

    const newOrder = [...userStories];
    [newOrder[index], newOrder[index + 1]] = [
      newOrder[index + 1],
      newOrder[index],
    ];
    get().applyReorder(newOrder);
    return newOrder;
  },

  // Persistance de l'ordre
  commitReorder: async (projectId, teamId, workspaceId) => {
    const { userStories, snapshot } = get();
    if (!snapshot) return; // Aucune réorganisation en attente

    try {
      const orderedIds = userStories.map((u) => u.id);
      const result = await reorderUserStoriesAction({
        projectId,
        workspaceId,
        teamId,
        orderedIds,
      });

      if (!result.success) {
        throw new Error(result.error || "Échec de la réorganisation");
      }

      // Succès : on vide le snapshot
      set({ snapshot: null });
    } catch (error) {
      // Rollback en cas d'erreur
      if (snapshot) {
        set({ userStories: snapshot, snapshot: null });
      }
      throw error; // Propager l'erreur pour affichage
    }
  },

  // Annulation manuelle
  rollbackReorder: () => {
    const { snapshot } = get();
    if (snapshot) {
      set({ userStories: snapshot, snapshot: null });
    }
  },

  // Réinitialisation
  clear: () => {
    set({ userStories: [], snapshot: null });
  },
}));
