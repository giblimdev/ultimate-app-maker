//@/features / persona / hooks / use - persona - store.ts;
import { create } from "zustand";
import { arrayMove } from "@dnd-kit/sortable";
import { reorderPersonas } from "../actions/persona-actions";

// Type du persona sérialisé (envoyé depuis le Server Component)
export interface PersonaItem {
  id: string;
  role: string;
  besoins: string[];
  isActive: boolean;
  displayOrder: number;
  projectId: string;
  createdAt: string;
  updatedAt: string;
}

interface PersonaStore {
  personas: PersonaItem[];

  // Initialisation
  setPersonas: (personas: PersonaItem[]) => void;

  // CRUD locale (pour mise à jour immédiate de l'UI)
  addPersona: (persona: PersonaItem) => void;
  updatePersona: (id: string, data: Partial<PersonaItem>) => void;
  removePersona: (id: string) => void;

  // DnD (Drag & Drop)
  reorderPersonas: (activeId: string, overId: string) => void;
}

export const usePersonaStore = create<PersonaStore>((set, get) => ({
  personas: [],

  setPersonas: (personas) => set({ personas }),

  addPersona: (persona) =>
    set((state) => ({ personas: [...state.personas, persona] })),

  updatePersona: (id, data) =>
    set((state) => ({
      personas: state.personas.map((p) =>
        p.id === id ? { ...p, ...data } : p,
      ),
    })),

  removePersona: (id) =>
    set((state) => ({
      personas: state.personas.filter((p) => p.id !== id),
    })),

  // Logique appelée par @dnd-kit lorsqu'on relâche un élément
  reorderPersonas: (activeId, overId) => {
    const { personas } = get();

    if (activeId === overId || !activeId || !overId) return;

    // 1. Trouver les index des éléments déplacés
    const oldIndex = personas.findIndex((p) => p.id === activeId);
    const newIndex = personas.findIndex((p) => p.id === overId);

    if (oldIndex === -1 || newIndex === -1) return;

    // 2. Réorganiser le tableau localement (Optimistic UI)
    const newPersonas = arrayMove(personas, oldIndex, newIndex).map(
      (p, index) => ({ ...p, displayOrder: index }), // Mettre à jour l'ordre local
    );

    // 3. Mettre à jour le store immédiatement
    set({ personas: newPersonas });

    // 4. Préparer les données pour le serveur
    const itemsToSync = newPersonas.map((p) => ({
      id: p.id,
      displayOrder: p.displayOrder,
    }));

    // 5. Appeler la Server Action en arrière-plan (sans bloquer l'UI)
    reorderPersonas({ items: itemsToSync }).catch(console.error);
  },
}));
