//

/*


path: "components/team/TeamForm.tsx",
    displayOrder: 5,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs : nom, slug, description, logo, couleur, icône, parent (select), actif",
      "Valider avec Zod (CreateTeamSchema ou UpdateTeamSchema)",
      "Gérer l'état loading",
      "Afficher la liste des équipes disponibles pour le parent (exclure l'équipe en cours en edit via excludeId)",
    ],
    fonctionnement:
      "Utilise React Hook Form + zodResolver. Reçoit defaultValues, onSubmit, teams (liste) et excludeId.",
    useby: ["features/team/components/TeamDialog.tsx"],
    props: [
      "defaultValues?: Partial<TeamFormValues>",
      "onSubmit: (data: TeamFormValues) => Promise<void>",
      "loading?: boolean",
      "teams: Team[]",
      "excludeId?: string",
    ],
    imports: [
      "useForm (react-hook-form)",
      "zodResolver",
      "CreateTeamSchema",
      "Input, Textarea, Switch, Select (ui)",
      "Loader2 (lucide-react)",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "excludeId ne suffit pas à empêcher tous les cycles (ex: A → B → A à deux niveaux) : le filtre côté UI est un confort, la vraie garantie vient d'assertNoCycle côté mutation.",
    type: "component",
    */
// components/team/TeamForm.tsx

// components/team/TeamForm.tsx

// components/team/TeamForm.tsx

"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateTeamSchema,
  type CreateTeamSchemaType,
} from "@/lib/validation/team";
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
import type { Team } from "@/features/team/team.types";

interface TeamFormProps {
  /** Valeurs initiales du formulaire (partielles) */
  defaultValues?: Partial<CreateTeamSchemaType>;
  /** Callback de soumission – reçoit les données validées */
  onSubmit: (data: CreateTeamSchemaType) => Promise<void> | void;
  /** État de chargement */
  loading?: boolean;
  /** Liste des équipes pour le sélecteur parent */
  teams: Team[];
  /** ID de l'équipe à exclure (mode édition) */
  excludeId?: string;
}

/**
 * Formulaire de création / modification d'une équipe.
 * Utilise React Hook Form + Zod (CreateTeamSchema).
 * Le slug est généré automatiquement côté serveur (par le mapper).
 */
export default function TeamForm({
  defaultValues,
  onSubmit,
  loading = false,
  teams,
  excludeId,
}: TeamFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateTeamSchemaType>({
    resolver: zodResolver(CreateTeamSchema),
    defaultValues: {
      name: defaultValues?.name || "",
      description: defaultValues?.description ?? "",
      logo: defaultValues?.logo ?? "",
      color: defaultValues?.color ?? "",
      icon: defaultValues?.icon ?? "",
      parentId: defaultValues?.parentId ?? undefined,
      isActive: defaultValues?.isActive ?? true,
    },
  });

  // Filtrer les équipes disponibles (exclure l'équipe en cours d'édition)
  const availableParents = teams
    .filter((t) => t.id !== excludeId)
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Nom */}
      <div className="space-y-2">
        <Label htmlFor="name">Nom *</Label>
        <Input
          id="name"
          {...register("name")}
          placeholder="Ex: Équipe de développement"
          disabled={loading}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Description de l'équipe (optionnel)"
          rows={3}
          disabled={loading}
        />
        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Logo */}
      <div className="space-y-2">
        <Label htmlFor="logo">URL du logo</Label>
        <Input
          id="logo"
          {...register("logo")}
          placeholder="https://example.com/logo.png"
          disabled={loading}
        />
        {errors.logo && (
          <p className="text-sm text-destructive">{errors.logo.message}</p>
        )}
      </div>

      {/* Couleur */}
      <div className="space-y-2">
        <Label htmlFor="color">Couleur (hex)</Label>
        <div className="flex items-center gap-2">
          <Input
            id="color"
            {...register("color")}
            placeholder="#FF0000"
            disabled={loading}
          />
          {watch("color") && (
            <div
              className="h-8 w-8 rounded border"
              style={{ backgroundColor: watch("color") }}
            />
          )}
        </div>
        {errors.color && (
          <p className="text-sm text-destructive">{errors.color.message}</p>
        )}
      </div>

      {/* Icône */}
      <div className="space-y-2">
        <Label htmlFor="icon">Nom d'icône (Lucide)</Label>
        <Input
          id="icon"
          {...register("icon")}
          placeholder="Ex: Users, Code, Star"
          disabled={loading}
        />
        {errors.icon && (
          <p className="text-sm text-destructive">{errors.icon.message}</p>
        )}
      </div>

      {/* Parent */}
      <div className="space-y-2">
        <Label htmlFor="parentId">Équipe parente</Label>
        <Select
          onValueChange={(value) => {
            setValue("parentId", value === "none" ? undefined : value);
          }}
          defaultValue={defaultValues?.parentId || "none"}
          disabled={loading}
        >
          <SelectTrigger id="parentId">
            <SelectValue placeholder="Aucune équipe parente" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Aucun parent</SelectItem>
            {availableParents.map((team) => (
              <SelectItem key={team.id} value={team.id}>
                {team.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.parentId && (
          <p className="text-sm text-destructive">{errors.parentId.message}</p>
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
          Enregistrer
        </Button>
      </div>
    </form>
  );
}
