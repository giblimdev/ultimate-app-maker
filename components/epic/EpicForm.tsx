// features/epic/components/EpicForm.tsx

"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateEpicSchema, type CreateEpicInput } from "@/lib/validation/epic";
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
import { EPIC_STATUSES } from "@/features/epic/epic.constants";
import { slugify } from "@/lib/utils/slugify";
import type { EpicFormValues } from "@/features/epic/epic.types";

interface EpicFormProps {
  /** Valeurs initiales du formulaire (partielles) */
  defaultValues?: Partial<EpicFormValues>;
  /** Callback de soumission – reçoit les données validées */
  onSubmit: (data: EpicFormValues) => Promise<void> | void;
  /** État de chargement */
  loading?: boolean;
  /** Mode : création ou édition (pour adapter le comportement du slug) */
  mode?: "create" | "edit";
}

/**
 * Formulaire de création / modification d'un epic.
 * Utilise React Hook Form + Zod (CreateEpicSchema).
 * Le slug est généré automatiquement à partir du nom en mode création,
 * mais reste modifiable manuellement si l'utilisateur le souhaite.
 */
export default function EpicForm({
  defaultValues,
  onSubmit,
  loading = false,
  mode = "create",
}: EpicFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateEpicInput>({
    resolver: zodResolver(CreateEpicSchema),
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
          placeholder="Ex: Configuration initiale"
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
            placeholder="configuration-initiale"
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
          placeholder="Description de l'epic (optionnel)"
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
            {EPIC_STATUSES.map((status) => (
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
