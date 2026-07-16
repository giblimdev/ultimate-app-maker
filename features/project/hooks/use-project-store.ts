import { create } from "zustand";
import { arrayMove } from "@dnd-kit/sortable";
import { reorderProjects } from "../actions/project-actions";

// Type du projet sérialisé (envoyé depuis le Server Component)
export interface ProjectItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
  teamId: string;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
  team?: { name: string } | null;
}

interface ProjectStore {
  projects: ProjectItem[];

  // Initialisation
  setProjects: (projects: ProjectItem[]) => void;

  // CRUD locale (pour mise à jour immédiate de l'UI)
  addProject: (project: ProjectItem) => void;
  updateProject: (id: string, data: Partial<ProjectItem>) => void;
  removeProject: (id: string) => void;

  // DnD (Drag & Drop)
  reorderProjects: (activeId: string, overId: string) => void;
}

export const useProjectStore = create<ProjectStore>((set, get) => ({
  projects: [],

  setProjects: (projects) => set({ projects }),

  addProject: (project) =>
    set((state) => ({ projects: [...state.projects, project] })),

  updateProject: (id, data) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === id ? { ...p, ...data } : p,
      ),
    })),

  removeProject: (id) =>
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
    })),

  // Logique appelée par @dnd-kit lorsqu'on relâche un élément
  reorderProjects: (activeId, overId) => {
    const { projects } = get();

    if (activeId === overId || !activeId || !overId) return;

    // 1. Trouver les index des éléments déplacés
    const oldIndex = projects.findIndex((p) => p.id === activeId);
    const newIndex = projects.findIndex((p) => p.id === overId);

    if (oldIndex === -1 || newIndex === -1) return;

    // 2. Réorganiser le tableau localement (Optimistic UI)
    const newProjects = arrayMove(projects, oldIndex, newIndex).map(
      (p, index) => ({ ...p, displayOrder: index }), // Mettre à jour l'ordre local
    );

    // 3. Mettre à jour le store immédiatement
    set({ projects: newProjects });

    // 4. Préparer les données pour le serveur
    const itemsToSync = newProjects.map((p) => ({
      id: p.id,
      displayOrder: p.displayOrder,
    }));

    // 5. Appeler la Server Action en arrière-plan (sans bloquer l'UI)
    // On utilise .catch pour éviter les erreurs non gérées en cas de échec réseau
    reorderProjects({ items: itemsToSync }).catch(console.error);
  },
}));
