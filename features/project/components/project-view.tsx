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
  arrayMove,
} from "@dnd-kit/sortable";
import { LayoutGrid, List, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  useProjectStore,
  ProjectItem,
} from "@/features/project/hooks/use-project-store";
import { ProjectCard } from "./project-card";
import { ProjectListItem } from "./project-list-item";
import { ProjectForm } from "./project-form";

interface ProjectViewProps {
  initialProjects: ProjectItem[];
  availableTeams: { id: string; name: string }[];
}

export function ProjectView({
  initialProjects,
  availableTeams,
}: ProjectViewProps) {
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null,
  );

  const projects = useProjectStore((state) => state.projects);
  const setProjects = useProjectStore((state) => state.setProjects);
  const reorder = useProjectStore((state) => state.reorderProjects);

  // Initialiser le store au montage
  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects, setProjects]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 }, // Évite le drag au simple clic
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      reorder(active.id as string, over.id as string);
    }
  };

  const handleEdit = (project: ProjectItem) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingProject(null);
    setIsFormOpen(false);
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
          <Plus className="w-4 h-4" /> Nouveau Projet
        </button>
      </div>

      {/* Conteneur DnD */}
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <SortableContext
          items={projects.map((p) => p.id)}
          strategy={verticalListSortingStrategy}
        >
          {viewMode === "card" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onEdit={handleEdit}
                />
              ))}
            </div>
          ) : (
            <div className="bg-background border border-border rounded-lg overflow-hidden flex flex-col">
              {projects.map((project) => (
                <ProjectListItem
                  key={project.id}
                  project={project}
                  onEdit={handleEdit}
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
              <ProjectForm
                project={editingProject}
                availableTeams={availableTeams}
                onClose={handleCloseForm}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
