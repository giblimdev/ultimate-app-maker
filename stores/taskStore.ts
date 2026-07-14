//

/*
path: "stores/taskStore.ts",
    displayOrder: 15,
    role: "État global du module Task",
    responsibilities: [
      "Stocker la liste des tâches",
      "setInitialData(tasks) : hydratation SSR",
      "refresh() : recharge via getTasks",
      "reorderTasks(newOrder) : optimistic update avec snapshot",
      "rollbackReorder() : restaure le snapshot",
      "commitReorder() : appelle reorderTasks puis vide le snapshot",
      "clear() : reset du store",
      "Stocker les filtres actifs (userStoryId, status) pour les refresh",
    ],
    fonctionnement: "Store Zustand avec snapshot mémoire.",
    useby: ["components/task/TaskPage.tsx"],
    props: ["Aucune"],
    imports: [
      "create (zustand)",
      "Task (type)",
      "getTasks (action)",
      "reorderTasks (action)",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "store",

*/
// stores/taskStore.ts
import { create } from "zustand";
import { getTasks } from "@/actions/task/getTasks";
import { reorderTasksAction } from "@/actions/task/reorderTasks";
import type { Task as TaskDTO } from "@/features/task/task.types";
import type { TaskStatus } from "@/lib/generated/prisma/client";

export interface TaskFilters {
  userStoryId?: string;
  status?: TaskStatus;
}

interface TaskState {
  tasks: TaskDTO[];
  filters: TaskFilters;
  snapshot: TaskDTO[] | null; // pour rollback en cas d'échec de reorder
  isLoading: boolean;
  error: string | null;
}

interface TaskActions {
  setInitialData: (tasks: TaskDTO[]) => void;
  refresh: () => Promise<void>;
  setFilters: (filters: Partial<TaskFilters>) => void;
  reorderTasks: (newOrder: TaskDTO[]) => void; // optimistic update
  rollbackReorder: () => void;
  commitReorder: () => Promise<void>;
  clear: () => void;
}

type TaskStore = TaskState & TaskActions;

export const useTaskStore = create<TaskStore>((set, get) => ({
  // --- État initial ---
  tasks: [],
  filters: {},
  snapshot: null,
  isLoading: false,
  error: null,

  // --- Actions ---

  // Hydratation SSR
  setInitialData: (tasks) => {
    set({ tasks, isLoading: false, error: null });
  },

  // Rafraîchir depuis le serveur (avec filtres actuels)
  refresh: async () => {
    const { filters } = get();
    set({ isLoading: true, error: null });
    try {
      const refreshed = await getTasks(filters);
      set({ tasks: refreshed, isLoading: false });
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

  // Mettre à jour les filtres et recharger
  setFilters: (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    }));
    // Recharger automatiquement
    get().refresh();
  },

  // Réordonnancement optimiste
  reorderTasks: (newOrder) => {
    const current = get().tasks;
    // On garde une copie pour rollback si la sauvegarde échoue
    set({
      snapshot: current,
      tasks: newOrder,
    });
  },

  // Annuler le réordonnancement
  rollbackReorder: () => {
    const { snapshot } = get();
    if (snapshot) {
      set({ tasks: snapshot, snapshot: null });
    }
  },

  // Sauvegarder définitivement l'ordre
  commitReorder: async () => {
    const { tasks, snapshot } = get();
    // On récupère les IDs dans l'ordre actuel
    const orderedIds = tasks.map((t) => t.id);
    try {
      await reorderTasksAction(orderedIds);
      // Succès : on vide le snapshot
      set({ snapshot: null });
    } catch (error) {
      // Échec : restaurer le snapshot
      if (snapshot) {
        set({ tasks: snapshot });
      }
      set({
        error:
          error instanceof Error
            ? error.message
            : "Erreur lors de la sauvegarde de l'ordre",
        snapshot: null,
      });
      throw error; // On relance pour que le composant puisse gérer l'erreur
    }
  },

  // Reset complet
  clear: () => {
    set({
      tasks: [],
      filters: {},
      snapshot: null,
      isLoading: false,
      error: null,
    });
  },
}));
