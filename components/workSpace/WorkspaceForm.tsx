//

/*


path: "components/workSpace/WorkspaceForm.tsx",
    displayOrder: 5,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs (nom, slug, actif)",
      "Valider avec Zod (CreateWorkspaceSchema ou UpdateWorkspaceSchema selon le mode)",
      "Gérer l'état loading pendant la soumission",
    ],
    fonctionnement:
      "Utilise React Hook Form + zodResolver. Reçoit defaultValues (vide en create, pré-rempli en edit via workspace.mapper.toForm) et un onSubmit fourni par WorkspaceDialog.",
    useby: ["features/workspace/components/WorkspaceDialog.tsx"],
    props: [
      "defaultValues?: Partial<WorkspaceFormValues>",
      "onSubmit: (data: WorkspaceFormValues) => Promise<void>",
      "loading?: boolean",
    ],
    imports: [
      "useForm (react-hook-form)",
      "zodResolver",
      "CreateWorkspaceSchema",
      "Input, Switch, Button (ui)",
      "Loader2 (lucide-react)",
    ],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",

    /*


    //@/components/workSpace/WorkspaceForm.tsx
/*
    path: "components/workSpace/WorkspaceForm.tsx",
    displayOrder: 5,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs (nom, slug, actif)",
      "Valider avec Zod (CreateWorkspaceSchema ou UpdateWorkspaceSchema selon le mode)",
      "Gérer l'état loading pendant la soumission",
    ],
    fonctionnement:
      "Utilise React Hook Form + zodResolver. Reçoit defaultValues (vide en create, pré-rempli en edit via workspace.mapper.toForm) et un onSubmit fourni par WorkspaceDialog.",
    useby: ["features/workspace/components/WorkspaceDialog.tsx"],
    props: [
      "defaultValues?: Partial<WorkspaceFormValues>",
      "onSubmit: (data: WorkspaceFormValues) => Promise<void>",
      "loading?: boolean",
    ],
    imports: [
      "useForm (react-hook-form)",
      "zodResolver",
      "CreateWorkspaceSchema",
      "Input, Switch, Button (ui)",
      "Loader2 (lucide-react)",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "isActive sans .default() dans le schéma Zod pour éviter le conflit input/output avec zodResolver (Zod v4). La valeur par défaut est gérée par useForm({ defaultValues }).",
    type: "component",
*/

"use client";

import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import {
  CreateWorkspaceSchema,
  type CreateWorkspaceSchemaType,
} from "@/lib/validation/workspace";
import { slugify } from "@/lib/utils/slugify";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface WorkspaceFormProps {
  defaultValues?: Partial<CreateWorkspaceSchemaType>;
  onSubmit: (data: CreateWorkspaceSchemaType) => Promise<void>;
  loading?: boolean;
}

export default function WorkspaceForm({
  defaultValues,
  onSubmit,
  loading = false,
}: WorkspaceFormProps) {
  // Indique si l'utilisateur a modifié le slug manuellement
  const slugManuallyEdited = useRef(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateWorkspaceSchemaType>({
    resolver: zodResolver(CreateWorkspaceSchema),
    defaultValues: {
      name: defaultValues?.name ?? "",
      slug: defaultValues?.slug ?? "",
      description: defaultValues?.description ?? "",
      logo: defaultValues?.logo ?? "",
      isActive: defaultValues?.isActive ?? true,
    },
  });

  // En mode édition, on considère que le slug est déjà défini
  useEffect(() => {
    if (defaultValues?.slug) {
      slugManuallyEdited.current = true;
    }
  }, [defaultValues?.slug]);

  const nameValue = watch("name");

  // Mise à jour automatique du slug tant que l'utilisateur ne l'a pas modifié
  useEffect(() => {
    if (!slugManuallyEdited.current) {
      setValue("slug", slugify(nameValue || ""), { shouldValidate: true });
    }
  }, [nameValue, setValue]);

  const isBusy = loading || isSubmitting;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      id="workspace-form"
    >
      {/* Nom */}
      <div className="space-y-1.5">
        <Label htmlFor="name">Nom</Label>
        <Input id="name" {...register("name")} disabled={isBusy} />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* Slug */}
      <div className="space-y-1.5">
        <Label htmlFor="slug">Slug</Label>
        <Input
          id="slug"
          {...register("slug", {
            onChange: () => {
              slugManuallyEdited.current = true;
            },
          })}
          disabled={isBusy}
        />
        <p className="text-xs text-muted-foreground">
          Généré automatiquement depuis le nom. Vous pouvez le modifier.
        </p>
        {errors.slug && (
          <p className="text-sm text-destructive">{errors.slug.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description")}
          disabled={isBusy}
        />
        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Logo */}
      <div className="space-y-1.5">
        <Label htmlFor="logo">Logo (URL)</Label>
        <Input
          id="logo"
          placeholder="https://..."
          {...register("logo")}
          disabled={isBusy}
        />
        {errors.logo && (
          <p className="text-sm text-destructive">{errors.logo.message}</p>
        )}
      </div>

      {/* Actif */}
      <div className="flex items-center justify-between">
        <Label htmlFor="isActive">Actif</Label>
        <Switch
          id="isActive"
          checked={watch("isActive")}
          onCheckedChange={(checked) =>
            setValue("isActive", checked, { shouldValidate: true })
          }
          disabled={isBusy}
        />
      </div>

      <Button type="submit" className="w-full" disabled={isBusy}>
        {isBusy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Enregistrer
      </Button>
    </form>
  );
}
