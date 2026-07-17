//@/features/persona/components/persona-view.tsx.
"use client";

import { useState, useEffect } from "react";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { LayoutGrid, List, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// On importe les composants et le type depuis les bons fichiers
import { PersonaCard } from "./persona-card";
import { PersonaListItem } from "./persona-list-item";
import { PersonaForm } from "./persona-form";
import { deletePersona } from "../actions/persona-actions";
import { usePersonaStore, PersonaItem } from "../hooks/use-persona-store"; // <-- Import du store et du type

interface PersonaViewProps {
  projectId: string;
  initialPersonas: PersonaItem[];
}

export function PersonaView({ projectId, initialPersonas }: PersonaViewProps) {
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPersona, setEditingPersona] = useState<PersonaItem | null>(
    null,
  );

  // Utilisation du store Zustand
  const personas = usePersonaStore((state) => state.personas);
  const setPersonas = usePersonaStore((state) => state.setPersonas);
  const reorder = usePersonaStore((state) => state.reorderPersonas);
  const removePersona = usePersonaStore((state) => state.removePersona);
  const addPersona = usePersonaStore((state) => state.addPersona);
  const updatePersonaStore = usePersonaStore((state) => state.updatePersona);

  // Initialiser le store au montage
  useEffect(() => {
    setPersonas(initialPersonas);
  }, [initialPersonas, setPersonas]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );

  // Le DnD devient ultra simple grâce au store
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      reorder(active.id as string, over.id as string);
    }
  };

  const handleEdit = (persona: PersonaItem) => {
    setEditingPersona(persona);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer ce persona ?")) return;

    // Mise à jour immédiate du store (Optimistic UI)
    removePersona(id);

    try {
      await deletePersona({ id });
    } catch (error) {
      console.error(error);
    }
  };

  const handleCloseForm = () => {
    setEditingPersona(null);
    setIsFormOpen(false);
  };

  const handlePersonaCreated = (newPersona: any) => {
    addPersona(newPersona);
    handleCloseForm();
  };

  const handlePersonaUpdated = (updatedPersona: any) => {
    updatePersonaStore(updatedPersona.id, updatedPersona);
    handleCloseForm();
  };

  return (
    <div className="space-y-6">
      {/* Header de la vue (Boutons Toggle + Créer) */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
          <button
            onClick={() => setViewMode("card")}
            className={`p-2 rounded-md transition-colors ${viewMode === "card" ? "bg-background shadow-sm" : "text-muted-foreground"}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-background shadow-sm" : "text-muted-foreground"}`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Nouveau Persona
        </button>
      </div>

      {/* Conteneur DnD */}
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <SortableContext
          items={personas.map((p) => p.id)}
          strategy={verticalListSortingStrategy}
        >
          {viewMode === "card" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {personas.map((persona) => (
                <PersonaCard
                  key={persona.id}
                  persona={persona}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <div className="bg-background border border-border rounded-lg overflow-hidden flex flex-col">
              {personas.map((persona) => (
                <PersonaListItem
                  key={persona.id}
                  persona={persona}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </SortableContext>
      </DndContext>

      {/* Panneau latéral pour le formulaire (SlideOver) */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50"
              onClick={handleCloseForm}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-md bg-background h-full shadow-xl overflow-y-auto p-6 border-l border-border"
            >
              <PersonaForm
                projectId={projectId}
                persona={editingPersona}
                onClose={handleCloseForm}
                onPersonaCreated={handlePersonaCreated}
                onPersonaUpdated={handlePersonaUpdated}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
