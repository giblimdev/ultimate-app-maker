//@/features/persona/components/persona-form.tsx

/*
    path :         /features/persona/components/persona-form.tsx
  description :  Formulaire de création et d'édition d'un Persona (utilisateur cible d'un projet).
  role :         Composant UI (Client Component). Gère la saisie du rôle, du statut actif, et l'ajout dynamique des besoins sous forme de tags.
  functioning :  Utilise react-hook-form et zod pour la validation. Détermine son mode (Création vs Édition) via la prop "persona". Appelle les Server Actions (createPersona/updatePersona) et notifie le parent via les callbacks onPersonaCreated/onPersonaUpdated. Gère l'ajout de besoins via un état local "besoinInput".

  imports :
  - import { useState } from "react";
  - import { useForm } from "react-hook-form";
  - import { zodResolver } from "@hookform/resolvers/zod";
  - import { z } from "zod";
  - import { X, Loader2, Plus } from "lucide-react";
  - import { createPersona, updatePersona } from "../actions/persona-actions";
  - import { PersonaItem } from "../hooks/use-persona-store";
  
  exports : 
  - export function PersonaForm({ projectId, persona, onClose, onPersonaCreated, onPersonaUpdated }: PersonaFormProps)
  
  props  : 
  - projectId: string (ID du projet auquel lier le persona)
  - persona: PersonaItem | null (Si fourni, passe en mode édition)
  - onClose: () => void (Fonction pour fermer le modal/SlideOver)
  - onPersonaCreated: (newPersona: any) => void (Callback après création réussie)
  - onPersonaUpdated: (updatedPersona: any) => void (Callback après mise à jour réussie)
  
  usedBy :  
  - features/persona/components/persona-view.tsx (Affiché à l'intérieur du panneau latéral SlideOver)
  
  notes :   
  - La validation Zod n'utilise pas `.default()` pour éviter un mismatch de type avec `zodResolver`. Les valeurs par défaut sont gérées directement dans le `defaultValues` de `useForm`.
  - L'ajout de besoins se fait en appuyant sur "Entrée" ou en cliquant sur "Ajouter".

 

*/

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Loader2, Plus } from "lucide-react";
import { createPersona, updatePersona } from "../actions/persona-actions";
import { PersonaItem } from "../hooks/use-persona-store";

// Correction : On enlève les .default() qui créent le mismatch de type
const personaSchema = z.object({
  role: z.string().min(1, "Le rôle est requis"),
  besoins: z.array(z.string()),
  isActive: z.boolean(),
});

type PersonaFormValues = z.infer<typeof personaSchema>;

interface PersonaFormProps {
  projectId: string;
  persona: PersonaItem | null;
  onClose: () => void;
  onPersonaCreated: (newPersona: any) => void;
  onPersonaUpdated: (updatedPersona: any) => void;
}

export function PersonaForm({
  projectId,
  persona,
  onClose,
  onPersonaCreated,
  onPersonaUpdated,
}: PersonaFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [besoinInput, setBesoinInput] = useState("");

  const isEditMode = !!persona;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PersonaFormValues>({
    resolver: zodResolver(personaSchema),
    defaultValues: {
      role: persona?.role || "",
      besoins: persona?.besoins || [],
      isActive: persona?.isActive ?? true,
    },
  });

  const currentBesoins = watch("besoins") || [];

  // Gestion de l'ajout de besoins (tableau de strings)
  const handleAddBesoin = () => {
    if (besoinInput.trim()) {
      setValue("besoins", [...currentBesoins, besoinInput.trim()]);
      setBesoinInput("");
    }
  };

  const handleRemoveBesoin = (index: number) => {
    const newBesoins = currentBesoins.filter((_, i) => i !== index);
    setValue("besoins", newBesoins);
  };

  const onSubmit = async (data: PersonaFormValues) => {
    setIsSubmitting(true);
    try {
      if (isEditMode && persona) {
        const res = await updatePersona({
          id: persona.id,
          role: data.role,
          besoins: data.besoins,
          isActive: data.isActive,
        });
        if (res?.data?.success) {
          onPersonaUpdated(res.data.persona);
          onClose();
        }
      } else {
        const res = await createPersona({
          role: data.role,
          besoins: data.besoins,
          projectId: projectId,
          isActive: data.isActive,
        });
        if (res?.data?.success) {
          onPersonaCreated(res.data.persona);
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
          {isEditMode ? "Modifier le persona" : "Nouveau persona"}
        </h2>
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 space-y-4">
        {/* Rôle */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Rôle du Persona *
          </label>
          <input
            {...register("role")}
            type="text"
            className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
            placeholder="Ex: Admin, Visiteur, Modérateur..."
          />
          {errors.role && (
            <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>
          )}
        </div>

        {/* Statut Actif */}
        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            id="isActive"
            {...register("isActive")}
            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          <label
            htmlFor="isActive"
            className="text-sm font-medium cursor-pointer"
          >
            Persona actif dans ce projet
          </label>
        </div>

        {/* Besoins (Array) */}
        <div>
          <label className="block text-sm font-medium mb-1">Besoins</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={besoinInput}
              onChange={(e) => setBesoinInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddBesoin();
                }
              }}
              className="flex-1 px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
              placeholder="Ex: Doit pouvoir exporter des données"
            />
            <button
              type="button"
              onClick={handleAddBesoin}
              className="px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Ajouter
            </button>
          </div>

          {/* Affichage des tags de besoins */}
          {currentBesoins.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {currentBesoins.map((besoin, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1.5 bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-full"
                >
                  {besoin}
                  <button
                    type="button"
                    onClick={() => handleRemoveBesoin(index)}
                    className="hover:text-red-600 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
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
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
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
