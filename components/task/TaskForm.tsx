//@/components/task/TaskForm.tsx
/*
path: "components/task/TaskForm.tsx",
    displayOrder: 5,
    role: "Formulaire création/modification",
    responsibilities: [
      "Gérer les champs : titre, description, statut, priorité, userStoryId, slug, assignations (multi-select d'utilisateurs)",
      "Valider avec Zod (CreateTaskSchema ou UpdateTaskSchema)",
      "Gérer l'état loading",
      "Récupérer les listes de userStories et d'utilisateurs via props",
    ],
    fonctionnement: "Utilise React Hook Form + zodResolver.",
    useby: ["components/task/TaskDialog.tsx"],
    props: [
      "defaultValues?: Partial<TaskFormValues>",
      "onSubmit: (data: TaskFormValues) => Promise<void>",
      "loading?: boolean",
      "userStories: UserStory[]",
      "users: User[]",
    ],
    imports: [
      "useForm (react-hook-form)",
      "zodResolver",
      "CreateTaskSchema",
      "Input, Textarea, Select, MultiSelect, Button (ui)",
      "Loader2 (lucide-react)",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "assignedUserIds sans .default([]) dans le schéma Zod (conflit input/output avec zodResolver, cf. fix workspace isActive). Les IDs (userStoryId, assignedUserIds) valident un cuid (min 1 caractère), pas un uuid : le schéma Prisma utilise @default(cuid()).",
    type: "component",
*/

// components/task/TaskForm.tsx
"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ChevronDown, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

import {
  CreateTaskSchema,
  type CreateTaskFormData,
} from "@/lib/validation/task";
import type { TaskFormValues } from "@/features/task/task.types";
import type { UserStory, User } from "@/lib/generated/prisma/client";
import {
  TASK_STATUS_OPTIONS,
  PRIORITY_OPTIONS,
} from "@/features/task/task.constants";

interface TaskFormProps {
  defaultValues?: Partial<TaskFormValues>;
  onSubmit: (data: TaskFormValues) => Promise<void>;
  loading?: boolean;
  userStories: UserStory[];
  users: User[];
}

export default function TaskForm({
  defaultValues,
  onSubmit,
  loading = false,
  userStories,
  users,
}: TaskFormProps) {
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>(
    defaultValues?.assignedUserIds ?? [],
  );
  const [openUserSelect, setOpenUserSelect] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateTaskFormData>({
    resolver: zodResolver(CreateTaskSchema),
    defaultValues: {
      title: defaultValues?.title ?? "",
      description: defaultValues?.description ?? "",
      status: defaultValues?.status ?? "TODO",
      priority: defaultValues?.priority ?? "MEDIUM",
      userStoryId: defaultValues?.userStoryId ?? "",
      slug: defaultValues?.slug ?? "",
      assignedUserIds: defaultValues?.assignedUserIds ?? [],
    },
  });

  // Si defaultValues change (ex: ouverture du dialogue en mode edit après un premier render en create), on resynchronise le formulaire
  useEffect(() => {
    if (defaultValues) {
      Object.entries(defaultValues).forEach(([key, value]) => {
        if (value !== undefined) {
          setValue(key as keyof CreateTaskFormData, value as any);
        }
      });
      if (defaultValues.assignedUserIds) {
        setSelectedUserIds(defaultValues.assignedUserIds);
      }
    }
  }, [defaultValues, setValue]);

  const handleFormSubmit = async (data: CreateTaskFormData) => {
    // assignedUserIds est garanti par defaultValues (assignedUserIds: []),
    // pas par un .default() côté schéma Zod (évite le conflit input/output avec zodResolver)
    await onSubmit(data as TaskFormValues);
  };

  // Options pour les utilisateurs
  const userOptions = users.map((user) => ({
    label: user.name || user.email || user.id,
    value: user.id,
  }));

  // Options pour les user stories
  const userStoryOptions = userStories.map((us) => ({
    label: us.name,
    value: us.id,
  }));

  // Gestion de la sélection/désélection d'un utilisateur
  const toggleUser = (userId: string) => {
    const newSelection = selectedUserIds.includes(userId)
      ? selectedUserIds.filter((id) => id !== userId)
      : [...selectedUserIds, userId];
    setSelectedUserIds(newSelection);
    setValue("assignedUserIds", newSelection, { shouldValidate: true });
  };

  // Supprimer un utilisateur du multi-select (via badge)
  const removeUser = (userId: string) => {
    const newSelection = selectedUserIds.filter((id) => id !== userId);
    setSelectedUserIds(newSelection);
    setValue("assignedUserIds", newSelection, { shouldValidate: true });
  };

  const isBusy = loading || isSubmitting;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      {/* Titre */}
      <div className="space-y-1">
        <label htmlFor="title" className="text-sm font-medium">
          Titre *
        </label>
        <Input
          id="title"
          {...register("title")}
          placeholder="Titre de la tâche"
          disabled={isBusy}
          className={errors.title ? "border-destructive" : ""}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      {/* Slug */}
      <div className="space-y-1">
        <label htmlFor="slug" className="text-sm font-medium">
          Slug (optionnel)
        </label>
        <Input
          id="slug"
          {...register("slug")}
          placeholder="slug-personnalise-ou-genere"
          disabled={isBusy}
          className={errors.slug ? "border-destructive" : ""}
        />
        {errors.slug && (
          <p className="text-sm text-destructive">{errors.slug.message}</p>
        )}
        <p className="text-xs text-muted-foreground">
          Si non fourni, un slug sera généré automatiquement à partir du titre.
        </p>
      </div>

      {/* Description */}
      <div className="space-y-1">
        <label htmlFor="description" className="text-sm font-medium">
          Description
        </label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Description détaillée..."
          disabled={isBusy}
          rows={3}
          className={errors.description ? "border-destructive" : ""}
        />
        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Statut */}
      <div className="space-y-1">
        <label htmlFor="status" className="text-sm font-medium">
          Statut *
        </label>
        <Select
          disabled={isBusy}
          onValueChange={(val) =>
            setValue("status", val as any, { shouldValidate: true })
          }
          value={watch("status")}
        >
          <SelectTrigger className={errors.status ? "border-destructive" : ""}>
            <SelectValue placeholder="Sélectionner un statut" />
          </SelectTrigger>
          <SelectContent>
            {TASK_STATUS_OPTIONS.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.status && (
          <p className="text-sm text-destructive">{errors.status.message}</p>
        )}
      </div>

      {/* Priorité */}
      <div className="space-y-1">
        <label htmlFor="priority" className="text-sm font-medium">
          Priorité *
        </label>
        <Select
          disabled={isBusy}
          onValueChange={(val) =>
            setValue("priority", val as any, { shouldValidate: true })
          }
          value={watch("priority")}
        >
          <SelectTrigger
            className={errors.priority ? "border-destructive" : ""}
          >
            <SelectValue placeholder="Sélectionner une priorité" />
          </SelectTrigger>
          <SelectContent>
            {PRIORITY_OPTIONS.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.priority && (
          <p className="text-sm text-destructive">{errors.priority.message}</p>
        )}
      </div>

      {/* User Story */}
      <div className="space-y-1">
        <label htmlFor="userStoryId" className="text-sm font-medium">
          User Story *
        </label>
        <Select
          disabled={isBusy}
          onValueChange={(val) =>
            setValue("userStoryId", val, { shouldValidate: true })
          }
          value={watch("userStoryId")}
        >
          <SelectTrigger
            className={errors.userStoryId ? "border-destructive" : ""}
          >
            <SelectValue placeholder="Sélectionner une user story" />
          </SelectTrigger>
          <SelectContent>
            {userStoryOptions.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.userStoryId && (
          <p className="text-sm text-destructive">
            {errors.userStoryId.message}
          </p>
        )}
      </div>

      {/* Assignations (multi-select) */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Assigné à</label>
        <Popover open={openUserSelect} onOpenChange={setOpenUserSelect}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              role="combobox"
              disabled={isBusy}
              className={cn(
                "w-full justify-between",
                errors.assignedUserIds && "border-destructive",
              )}
            >
              {selectedUserIds.length === 0
                ? "Sélectionner des utilisateurs..."
                : `${selectedUserIds.length} sélectionné(s)`}
              <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full p-0">
            <Command>
              <CommandInput placeholder="Rechercher un utilisateur..." />
              <CommandEmpty>Aucun utilisateur trouvé.</CommandEmpty>
              <CommandGroup>
                {userOptions.map((user) => (
                  <CommandItem
                    key={user.value}
                    onSelect={() => toggleUser(user.value)}
                    className="flex items-center gap-2"
                  >
                    <div
                      className={cn(
                        "w-4 h-4 border rounded-sm",
                        selectedUserIds.includes(user.value)
                          ? "bg-primary border-primary"
                          : "border-input",
                      )}
                    />
                    {user.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </Command>
          </PopoverContent>
        </Popover>
        {/* Affichage des badges des utilisateurs sélectionnés */}
        {selectedUserIds.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {selectedUserIds.map((userId) => {
              const user = users.find((u) => u.id === userId);
              return (
                <Badge
                  key={userId}
                  variant="secondary"
                  className="flex items-center gap-1"
                >
                  {user?.name || user?.email || userId}
                  <X
                    className="h-3 w-3 cursor-pointer hover:text-destructive"
                    onClick={() => removeUser(userId)}
                  />
                </Badge>
              );
            })}
          </div>
        )}
        {errors.assignedUserIds && (
          <p className="text-sm text-destructive">
            {errors.assignedUserIds.message}
          </p>
        )}
      </div>

      {/* Bouton de soumission */}
      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={isBusy}>
          {isBusy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Enregistrer
        </Button>
      </div>
    </form>
  );
}
