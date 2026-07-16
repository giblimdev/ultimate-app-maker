// src/features/teams/components/team-form.tsx
"use client";

import { useState, useEffect } from "react"; // Ajout de useEffect
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { saveTeam } from "../actions/team-actions";
import { Team } from "@/lib/generated/prisma/client";

const teamSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
  slug: z
    .string()
    .min(2)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Format invalide (minuscules, chiffres, tirets).",
    ),
  description: z.string().optional().nullable(),
  teamType: z.enum([
    "WORKSPACE",
    "ORGANIZATION",
    "TEAMORGANIC",
    "TEAMFuNCTIONAL",
  ]),
});

type TeamFormValues = z.infer<typeof teamSchema>;

interface TeamFormProps {
  team?: Team | null;
  onSuccess?: () => void;
}

export function TeamForm({ team, onSuccess }: TeamFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Permet de savoir si l'utilisateur a modifié le slug manuellement
  // Si on édite une équipe existante, on considère que le slug est déjà défini manuellement
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(
    !!team?.slug,
  );

  const {
    register,
    handleSubmit,
    watch, // Permet d'écouter la valeur du champ "name"
    setValue, // Permet de mettre à jour la valeur du champ "slug"
    formState: { errors },
  } = useForm<TeamFormValues>({
    resolver: zodResolver(teamSchema),
    defaultValues: {
      id: team?.id || undefined,
      name: team?.name || "",
      slug: team?.slug || "",
      description: team?.description || "",
      teamType: team?.teamType || "WORKSPACE",
    },
  });

  // Fonction pour transformer un texte en slug
  const slugify = (text: string) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .normalize("NFD") // Sépare les lettres de leurs accents
      .replace(/[\u0300-\u036f]/g, "") // Supprime les accents
      .replace(/[^a-z0-9\s-]/g, "") // Supprime les caractères spéciaux
      .replace(/\s+/g, "-") // Remplace les espaces par des tirets
      .replace(/-+/g, "-"); // Évite les tirets multiples
  };

  // On écoute le champ "name"
  const nameValue = watch("name");

  useEffect(() => {
    // Si l'utilisateur n'a pas touché au slug manuellement, on génère
    if (!isSlugManuallyEdited) {
      setValue("slug", slugify(nameValue || ""), { shouldValidate: true });
    }
  }, [nameValue, isSlugManuallyEdited, setValue]);

  async function onSubmit(values: TeamFormValues) {
    setIsSubmitting(true);
    try {
      const result = await saveTeam(values);

      if (result?.data?.success) {
        toast.success(team ? "Équipe mise à jour" : "Équipe créée avec succès");
        onSuccess?.();
      } else {
        toast.error(result?.data?.error || "Une erreur est survenue.");
      }
    } catch (error) {
      toast.error("Erreur réseau.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  // On récupère l'enregistrement du slug pour y ajouter un onChange personnalisé
  const slugRegister = register("slug");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Nom de l'équipe */}
      <div className="space-y-1">
        <label htmlFor="name" className={labelClass}>
          Nom de l'équipe
        </label>
        <input
          id="name"
          placeholder="Ex: Équipe Marketing"
          {...register("name")}
          disabled={isSubmitting}
          className={inputClass}
        />
        {errors.name && (
          <p className="text-xs text-red-500">{errors.name.message}</p>
        )}
      </div>

      {/* Slug */}
      <div className="space-y-1">
        <label htmlFor="slug" className={labelClass}>
          Identifiant unique (Slug)
        </label>
        <input
          id="slug"
          placeholder="ex: equipe-marketing"
          {...slugRegister}
          onChange={(e) => {
            // Quand l'utilisateur écrit dans le slug, on bloque l'auto-génération
            setIsSlugManuallyEdited(true);
            slugRegister.onChange(e); // On laisse React Hook Form faire son travail habituel
          }}
          disabled={isSubmitting}
          className={inputClass}
        />
        <p className="text-xs text-gray-500">
          Utilisé dans les URLs. Minuscules et tirets uniquement.
        </p>
        {errors.slug && (
          <p className="text-xs text-red-500">{errors.slug.message}</p>
        )}
      </div>

      {/* Type d'équipe */}
      <div className="space-y-1">
        <label htmlFor="teamType" className={labelClass}>
          Type d'organisation
        </label>
        <select
          id="teamType"
          {...register("teamType")}
          disabled={isSubmitting}
          className={inputClass}
        >
          <option value="WORKSPACE">Workspace</option>
          <option value="ORGANIZATION">Organisation</option>
          <option value="TEAMORGANIC">Équipe Organique</option>
          <option value="TEAMFuNCTIONAL">Équipe Fonctionnelle</option>
        </select>
        {errors.teamType && (
          <p className="text-xs text-red-500">{errors.teamType.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-1">
        <label htmlFor="description" className={labelClass}>
          Description (Optionnel)
        </label>
        <textarea
          id="description"
          placeholder="Courte description des objectifs de l'équipe..."
          {...register("description")}
          disabled={isSubmitting}
          className={`${inputClass} resize-none`}
        />
        {errors.description && (
          <p className="text-xs text-red-500">{errors.description.message}</p>
        )}
      </div>

      {/* Boutons d'action */}
      <div className="flex justify-end gap-2 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onSuccess}
          disabled={isSubmitting}
        >
          Annuler
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sauvegarde...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />{" "}
              {team ? "Mettre à jour" : "Créer l'équipe"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
