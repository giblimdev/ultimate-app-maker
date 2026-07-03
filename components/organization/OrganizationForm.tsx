// components/organization/OrganizationForm.tsx
"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import {
  createOrganizationAction,
  updateOrganizationAction,
} from "@/actions/organizations";

// Schéma de validation
const organizationFormSchema = z.object({
  name: z.string().min(1, "Le nom est requis").max(100),
  slug: z.string().optional(),
  description: z.string().nullable().optional(),
  logo: z.string().url("URL invalide").nullable().optional(),
});

type OrganizationFormData = z.infer<typeof organizationFormSchema>;

interface OrganizationFormProps {
  userId: string;
  initialData?: Partial<OrganizationFormData> & { id?: string };
  mode: "create" | "edit";
}

export function OrganizationForm({
  userId,
  initialData,
  mode,
}: OrganizationFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OrganizationFormData>({
    resolver: zodResolver(organizationFormSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      slug: initialData?.slug ?? "",
      description: initialData?.description ?? "",
      logo: initialData?.logo ?? "",
    },
  });

  const onSubmit: SubmitHandler<OrganizationFormData> = async (data) => {
    setServerError(null);
    try {
      if (mode === "create") {
        await createOrganizationAction(data, userId);
      } else if (mode === "edit" && initialData?.id) {
        await updateOrganizationAction(initialData.id, data, userId);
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
        <label htmlFor="name" className="block font-medium">
          Nom *
        </label>
        <input
          id="name"
          {...register("name")}
          className="mt-1 w-full border rounded px-3 py-2"
          placeholder="Ex: Acme Inc."
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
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
        <p className="text-sm text-gray-500">Utilisé dans l’URL. Unique.</p>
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
          placeholder="Décrivez votre organisation..."
        />
      </div>

      <div>
        <label htmlFor="logo" className="block font-medium">
          Logo (URL)
        </label>
        <input
          id="logo"
          {...register("logo")}
          className="mt-1 w-full border rounded px-3 py-2"
          placeholder="https://exemple.com/logo.png"
        />
        {errors.logo && (
          <p className="text-red-500 text-sm mt-1">{errors.logo.message}</p>
        )}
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
              ? "Créer l'organisation"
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
