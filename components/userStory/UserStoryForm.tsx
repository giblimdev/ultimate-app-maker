//

/*
 path: "features/user-story/components/UserStoryForm.tsx",
    displayOrder: 7,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs : nom, slug, description, actif",
      "Valider avec Zod (CreateUserStorySchema ou UpdateUserStorySchema)",
      "Gérer l'état loading",
    ],
    fonctionnement: "Utilise React Hook Form + zodResolver.",
    useby: ["features/user-story/components/UserStoryDialog.tsx"],
    props: [
      "defaultValues?: Partial<UserStoryFormValues>",
      "onSubmit: (data: UserStoryFormValues) => Promise<void>",
      "loading?: boolean",
    ],
    imports: [
      "useForm",
      "zodResolver",
      "CreateUserStorySchema",
      "Input, Textarea, Switch, Button",
      "Loader2",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug peut être généré automatiquement à partir du nom.",
    type: "component",
*/
"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateUserStorySchema } from "@/lib/validation/user-story";
import type { UserStoryFormValues } from "@/features/user-story/user-story.types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface UserStoryFormProps {
  /** Valeurs par défaut du formulaire (pour l'édition) */
  defaultValues?: Partial<UserStoryFormValues>;
  /** Fonction de soumission */
  onSubmit: (data: UserStoryFormValues) => Promise<void>;
  /** État de chargement */
  loading?: boolean;
}

/**
 * Formulaire de création / modification d'une user story.
 * Utilise React Hook Form avec validation Zod.
 * Le slug est généré automatiquement à partir du nom si non modifié.
 */
export default function UserStoryForm({
  defaultValues,
  onSubmit,
  loading = false,
}: UserStoryFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<UserStoryFormValues>({
    resolver: zodResolver(CreateUserStorySchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      isActive: true,
      ...defaultValues,
    },
  });

  const name = watch("name");

  // Auto-génération du slug à partir du nom
  useEffect(() => {
    // Si le slug n'a pas été modifié manuellement (ou si c'est la création)
    // On vérifie si le slug actuel correspond au slug généré à partir du nom
    const currentSlug = watch("slug");
    if (name && !defaultValues?.slug) {
      const generatedSlug = name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");
      setValue("slug", generatedSlug);
    }
  }, [name, setValue, defaultValues?.slug, watch]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Nom */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Nom *
        </label>
        <Input id="name" {...register("name")} />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      {/* Slug */}
      <div>
        <label htmlFor="slug" className="block text-sm font-medium">
          Slug *
        </label>
        <Input id="slug" {...register("slug")} />
        {errors.slug && (
          <p className="text-sm text-red-500">{errors.slug.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium">
          Description
        </label>
        <Textarea id="description" {...register("description")} />
      </div>

      {/* Actif */}
      <div className="flex items-center gap-2">
        <Switch id="isActive" {...register("isActive")} />
        <label htmlFor="isActive" className="text-sm font-medium">
          Actif
        </label>
      </div>

      {/* Bouton de soumission */}
      <Button type="submit" disabled={loading}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Enregistrer
      </Button>
    </form>
  );
}
