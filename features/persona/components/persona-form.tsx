"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X } from "lucide-react";
import { useProjectStore } from "../hooks/use-project-store";
import { createProject, updateProject } from "../actions/project-actions";
import { ProjectItem } from "../hooks/use-project-store";

const projectSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  description: z.string().optional(),
  teamId: z.string().min(1, "La team est requise"),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]),
  slug: z.string().optional(),
});

type ProjectFormValues = z.infer<typeof projectSchema>;

interface ProjectFormProps {
  project: ProjectItem | null;
  availableTeams: { id: string; name: string }[];
  onClose: () => void;
}

export function ProjectForm({
  project,
  availableTeams,
  onClose,
}: ProjectFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const addProject = useProjectStore((state) => state.addProject);
  const updateProjectStore = useProjectStore((state) => state.updateProject);

  const isEditMode = !!project;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: project?.name || "",
      description: project?.description || "",
      teamId: project?.teamId || "",
      status: project?.status || "DRAFT",
      slug: project?.slug || "",
    },
  });

  const nameValue = watch("name");

  // Auto-génération du slug à partir du nom (seulement si l'utilisateur n'a pas tapé de slug manuellement)
  useEffect(() => {
    if (!isEditMode) {
      const generatedSlug = nameValue
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setValue("slug", generatedSlug);
    }
  }, [nameValue, isEditMode, setValue]);

  const onSubmit = async (data: ProjectFormValues) => {
    setIsSubmitting(true);
    try {
      if (isEditMode && project) {
        // Mise à jour
        const res = await updateProject({ id: project.id, ...data });
        if (res?.data?.success) {
          updateProjectStore(project.id, res.data.project as any);
          onClose();
        }
      } else {
        // Création
        const res = await createProject(data);
        if (res?.data?.success) {
          addProject(res.data.project as any);
          onClose();
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-border">
        <h2 className="text-xl font-bold">
          {isEditMode ? "Modifier le projet" : "Nouveau projet"}
        </h2>
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 space-y-4">
        {/* Nom */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Nom du projet *
          </label>
          <input
            {...register("name")}
            type="text"
            className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
            placeholder="Ex: Refonte E-commerce"
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Slug (Optionnel) */}
        <div>
          <label className="block text-sm font-medium mb-1">Slug</label>
          <input
            {...register("slug")}
            type="text"
            className="w-full px-3 py-2 border border-border rounded-md bg-muted/50 text-muted-foreground focus:ring-2 focus:ring-primary focus:outline-none font-mono text-sm"
            placeholder="refonte-e-commerce"
          />
        </div>

        {/* Team */}
        <div>
          <label className="block text-sm font-medium mb-1">Team *</label>
          <select
            {...register("teamId")}
            className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
          >
            <option value="">Sélectionner une team</option>
            {availableTeams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
          {errors.teamId && (
            <p className="text-red-500 text-xs mt-1">{errors.teamId.message}</p>
          )}
        </div>

        {/* Statut */}
        <div>
          <label className="block text-sm font-medium mb-1">Statut</label>
          <select
            {...register("status")}
            className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
          >
            <option value="DRAFT">Brouillon (DRAFT)</option>
            <option value="ACTIVE">Actif (ACTIVE)</option>
            <option value="ARCHIVED">Archivé (ARCHIVED)</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            {...register("description")}
            rows={4}
            className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
            placeholder="Description courte du projet..."
          />
        </div>

        {/* Boutons d'action */}
        <div className="pt-4 flex gap-2 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {isSubmitting
              ? "Enregistrement..."
              : isEditMode
                ? "Mettre à jour"
                : "Créer"}
          </button>
        </div>
      </form>
    </div>
  );
}
