//

/*path: "features/project/components/ProjectForm.tsx",
    displayOrder: 5,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs : nom, slug, description, statut, actif",
      "Valider avec Zod (CreateProjectSchema ou UpdateProjectSchema)",
      "Gérer l'état loading",
    ],
    fonctionnement: "Utilise React Hook Form + zodResolver.",
    useby: ["features/project/components/ProjectDialog.tsx"],
    props: [
      "defaultValues?: Partial<ProjectFormValues>",
      "onSubmit: (data: ProjectFormValues) => Promise<void>",
      "loading?: boolean",
    ],
    imports: [
      "useForm",
      "zodResolver",
      "CreateProjectSchema",
      "Input, Textarea, Select, Switch, Button",
      "Loader2",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Le slug peut être généré automatiquement à partir du nom (via slugify).",
    type: "component",
    */
// features/project/components/ProjectForm.tsx

"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateProjectSchema,
  type CreateProjectInput,
} from "@/lib/validation/project";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { PROJECT_STATUSES } from "@/features/project/project.constants";
import { slugify } from "@/lib/utils/slugify";
import type { ProjectFormValues } from "@/features/project/project.types";

interface ProjectFormProps {
  /** Valeurs initiales du formulaire (partielles) */
  defaultValues?: Partial<ProjectFormValues>;
  /** Callback de soumission – reçoit les données validées */
  onSubmit: (data: ProjectFormValues) => Promise<void> | void;
  /** État de chargement */
  loading?: boolean;
  /** Mode : création ou édition (pour adapter le comportement du slug) */
  mode?: "create" | "edit";
}

/**
 * Formulaire de création / modification d'un projet.
 * Utilise React Hook Form + Zod (CreateProjectSchema).
 * Le slug est généré automatiquement à partir du nom en mode création,
 * mais reste modifiable manuellement si l'utilisateur le souhaite.
 */
export default function ProjectForm({
  defaultValues,
  onSubmit,
  loading = false,
  mode = "create",
}: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateProjectInput>({
    resolver: zodResolver(CreateProjectSchema),
    defaultValues: {
      name: defaultValues?.name || "",
      description: defaultValues?.description || "",
      slug: defaultValues?.slug || "",
      status: defaultValues?.status || "DRAFT",
      isActive: defaultValues?.isActive ?? true,
    },
  });

  const nameValue = watch("name");
  const slugValue = watch("slug");

  // Génération automatique du slug à partir du nom (uniquement en mode création)
  useEffect(() => {
    if (mode === "create" && nameValue && !slugValue) {
      const generatedSlug = slugify(nameValue);
      setValue("slug", generatedSlug);
    }
  }, [nameValue, slugValue, setValue, mode]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Nom */}
      <div className="space-y-2">
        <Label htmlFor="name">Nom *</Label>
        <Input
          id="name"
          {...register("name")}
          placeholder="Ex: Site e-commerce"
          disabled={loading}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* Slug */}
      <div className="space-y-2">
        <Label htmlFor="slug">Slug</Label>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">/</span>
          <Input
            id="slug"
            {...register("slug")}
            placeholder="site-ecommerce"
            disabled={loading}
            className="flex-1"
          />
        </div>
        {errors.slug && (
          <p className="text-sm text-destructive">{errors.slug.message}</p>
        )}
        {mode === "create" && (
          <p className="text-xs text-muted-foreground">
            Le slug est généré automatiquement à partir du nom, vous pouvez le
            modifier.
          </p>
        )}
        {mode === "edit" && (
          <p className="text-xs text-muted-foreground">
            Modifiez le slug si nécessaire (attention à l'unicité).
          </p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Description du projet (optionnel)"
          rows={3}
          disabled={loading}
        />
        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Statut */}
      <div className="space-y-2">
        <Label htmlFor="status">Statut</Label>
        <Select
          onValueChange={(value) =>
            setValue(
              "status",
              value as "DRAFT" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED",
            )
          }
          defaultValue={defaultValues?.status || "DRAFT"}
          disabled={loading}
        >
          <SelectTrigger id="status">
            <SelectValue placeholder="Sélectionner un statut" />
          </SelectTrigger>
          <SelectContent>
            {PROJECT_STATUSES.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.status && (
          <p className="text-sm text-destructive">{errors.status.message}</p>
        )}
      </div>

      {/* Actif */}
      <div className="flex items-center justify-between">
        <Label htmlFor="isActive" className="cursor-pointer">
          Actif
        </Label>
        <Switch
          id="isActive"
          checked={watch("isActive")}
          onCheckedChange={(checked) => setValue("isActive", checked)}
          disabled={loading}
        />
        {errors.isActive && (
          <p className="text-sm text-destructive">{errors.isActive.message}</p>
        )}
      </div>

      {/* Bouton de soumission */}
      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {mode === "create" ? "Créer" : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
}
