// components/forms/ProjectForm.tsx
"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { createProjectAction } from "@/actions/projects";
import { updateProjectAction } from "@/actions/project";

// Schéma de validation (sans .default() pour que le type soit cohérent)
const projectFormSchema = z.object({
  title: z.string().min(1, "Le titre est requis").max(100),
  slug: z.string().optional(),
  description: z.string().nullable().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]), // pas de default ici
});

// Type inféré – status est requis
type ProjectFormData = z.infer<typeof projectFormSchema>;

interface ProjectFormProps {
  organizationId: string;
  userId: string;
  initialData?: Partial<ProjectFormData> & { id?: string };
  mode: "create" | "edit";
}

export function ProjectForm({
  organizationId,
  userId,
  initialData,
  mode,
}: ProjectFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      slug: initialData?.slug ?? "",
      description: initialData?.description ?? "",
      status: initialData?.status ?? "DRAFT", // valeur par défaut ici
    },
  });

  const onSubmit: SubmitHandler<ProjectFormData> = async (data) => {
    setServerError(null);
    try {
      if (mode === "create") {
        await createProjectAction(data, organizationId, userId);
      } else if (mode === "edit" && initialData?.id) {
        await updateProjectAction(initialData.id, data, userId);
      }
    } catch (error: any) {
      setServerError(error.message || "Une erreur est survenue");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {serverError && (
        <div className="p-3 bg-red-100 text-red-700 rounded">{serverError}</div>
      )}

      <div>
        <label htmlFor="title" className="block font-medium">
          Titre *
        </label>
        <input
          id="title"
          {...register("title")}
          className="mt-1 w-full border rounded px-3 py-2"
          placeholder="Ex: Application mobile"
        />
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="slug" className="block font-medium">
          Slug (URL personnalisée)
        </label>
        <input
          id="slug"
          {...register("slug")}
          className="mt-1 w-full border rounded px-3 py-2"
          placeholder="laissez vide pour auto-génération"
        />
        <p className="text-sm text-gray-500">
          Utilisé dans l’URL. Unique dans l’organisation.
        </p>
        {errors.slug && (
          <p className="text-red-500 text-sm mt-1">{errors.slug.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block font-medium">
          Description
        </label>
        <textarea
          id="description"
          rows={4}
          {...register("description")}
          className="mt-1 w-full border rounded px-3 py-2"
          placeholder="Décrivez le projet..."
        />
      </div>

      <div>
        <label htmlFor="status" className="block font-medium">
          Statut
        </label>
        <select
          id="status"
          {...register("status")}
          className="mt-1 w-full border rounded px-3 py-2"
        >
          <option value="DRAFT">Brouillon</option>
          <option value="ACTIVE">Actif</option>
          <option value="ARCHIVED">Archivé</option>
        </select>
      </div>

      <div className="flex gap-4 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting
            ? "Enregistrement..."
            : mode === "create"
              ? "Créer le projet"
              : "Mettre à jour"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-4 py-2 border rounded hover:bg-gray-50"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
