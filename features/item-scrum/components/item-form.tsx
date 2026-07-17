//@/.. ./item-form
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Loader2, Braces } from "lucide-react";
import {
  createItemScrum,
  updateItemScrum,
  bulkCreateItems,
} from "../actions/item-scrum-actions";

const itemSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  type: z.enum(["EPIC", "USERSTORY", "TASK"]),
  parentId: z.string().optional().nullable(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional().nullable(),
  status: z.string().optional(),
  description: z.string().optional().nullable(),
});

type ItemFormValues = z.infer<typeof itemSchema>;

interface ItemFormProps {
  projectId: string;
  items: any[];
  onClose: () => void;
  onItemCreated: (newItem: any) => void;
  onItemUpdated: (updatedItem: any) => void;
  onItemsBulkCreated?: (newItems: any[]) => void; // Nouveau callback pour le JSON
  defaultType?: "EPIC" | "USERSTORY" | "TASK";
  defaultParentId?: string | null;
  itemToEdit?: any | null;
}

export function ItemForm({
  projectId,
  items,
  onClose,
  onItemCreated,
  onItemUpdated,
  onItemsBulkCreated,
  defaultType = "TASK",
  defaultParentId = null,
  itemToEdit = null,
}: ItemFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isJsonMode, setIsJsonMode] = useState(false); // Toggle pour le mode JSON
  const [jsonText, setJsonText] = useState(""); // Contenu du champ JSON
  const [jsonError, setJsonError] = useState<string | null>(null);

  const isEditMode = !!itemToEdit;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      name: itemToEdit?.name || "",
      type: itemToEdit?.type || defaultType,
      parentId: itemToEdit?.parentId || defaultParentId,
      priority: itemToEdit?.priority || "MEDIUM",
      status: itemToEdit?.status || "TODO",
      description: itemToEdit?.description || "",
    },
  });

  const watchedType = watch("type");

  const availableParents = items.filter((item) => {
    if (watchedType === "USERSTORY") return item.type === "EPIC";
    if (watchedType === "TASK") return item.type === "USERSTORY";
    return false;
  });

  useEffect(() => {
    if (watchedType === "EPIC") {
      setValue("parentId", null);
    }
  }, [watchedType, setValue]);

  const onSubmit = async (data: ItemFormValues) => {
    setIsSubmitting(true);
    try {
      if (isEditMode && itemToEdit) {
        const res = await updateItemScrum({
          id: itemToEdit.id,
          name: data.name,
          description: data.description,
          priority: data.priority,
          status: data.status,
        });
        if (res?.data?.success && res.data.item) {
          onItemUpdated(res.data.item);
          onClose();
        }
      } else {
        const res = await createItemScrum({
          name: data.name,
          type: data.type,
          projectId: projectId,
          parentId: data.parentId || null,
          priority: data.priority,
          status: "TODO",
        });
        if (res?.data?.success && res.data.item) {
          onItemCreated(res.data.item);
          onClose();
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Soumission du mode JSON
  const handleJsonSubmit = async () => {
    setJsonError(null);
    setIsSubmitting(true);

    try {
      const parsedData = JSON.parse(jsonText);

      if (!Array.isArray(parsedData)) {
        throw new Error("Le JSON doit être un tableau d'objets [...]");
      }

      const res = await bulkCreateItems({ projectId, items: parsedData });

      if (res?.data?.success && res.data.items) {
        if (onItemsBulkCreated) {
          onItemsBulkCreated(res.data.items);
        }
        onClose();
      } else {
        throw new Error("Erreur serveur lors de l'import.");
      }
    } catch (error: any) {
      setJsonError(error.message || "Format JSON invalide.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Template JSON par défaut pour aider l'utilisateur
  const defaultJsonTemplate = JSON.stringify(
    [
      {
        name: "Mon Epic",
        type: "EPIC",
        priority: "HIGH",
        children: [
          {
            name: "Ma User Story",
            type: "USERSTORY",
            children: [
              { name: "Ma Tâche technique", type: "TASK", priority: "MEDIUM" },
            ],
          },
        ],
      },
    ],
    null,
    2,
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-background rounded-xl shadow-xl w-full max-w-md border border-border max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-border sticky top-0 bg-background z-10">
          <h2 className="text-lg font-bold">
            {isEditMode ? "Modifier l'item" : "Nouvel Item Scrum"}
          </h2>
          <div className="flex items-center gap-2">
            {/* Bouton de bascule JSON (masqué en mode édition) */}
            {!isEditMode && (
              <button
                type="button"
                onClick={() => setIsJsonMode(!isJsonMode)}
                className={`flex items-center gap-1 px-2 py-1 text-xs rounded-md border transition-colors ${isJsonMode ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-muted"}`}
              >
                <Braces className="w-3 h-3" /> JSON
              </button>
            )}
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Contenu Conditionnel */}
        {isJsonMode ? (
          /* MODE JSON */
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Importer un tableau JSON
              </label>
              <textarea
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                rows={15}
                className="w-full px-3 py-2 border border-border rounded-md bg-muted/50 font-mono text-xs focus:ring-2 focus:ring-primary focus:outline-none"
                placeholder={defaultJsonTemplate}
              />
              {jsonError && (
                <p className="text-red-500 text-xs mt-1">{jsonError}</p>
              )}
              <p className="text-xs text-muted-foreground mt-2">
                Le JSON doit être un tableau. Les enfants se mettent dans la clé{" "}
                <code>children</code>.
              </p>
            </div>

            <div className="pt-4 flex gap-2 justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleJsonSubmit}
                disabled={isSubmitting || !jsonText}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                Importer
              </button>
            </div>
          </div>
        ) : (
          /* MODE FORMULAIRE CLASSIQUE */
          <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nom *</label>
              <input
                {...register("name")}
                type="text"
                autoFocus
                className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
                placeholder="Ex: Créer la page de login"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {!isEditMode && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Type *
                  </label>
                  <select
                    {...register("type")}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
                  >
                    <option value="EPIC">Epic</option>
                    <option value="USERSTORY">User Story</option>
                    <option value="TASK">Task</option>
                  </select>
                </div>

                {watchedType !== "EPIC" && (
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Parent{" "}
                      {watchedType === "USERSTORY" ? "(Epic)" : "(User Story)"}
                    </label>
                    <select
                      {...register("parentId")}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
                      disabled={availableParents.length === 0}
                    >
                      <option value="">Aucun parent</option>
                      {availableParents.map((parent) => (
                        <option key={parent.id} value={parent.id}>
                          {parent.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </>
            )}

            <div>
              <label className="block text-sm font-medium mb-1">Priorité</label>
              <div className="grid grid-cols-4 gap-2">
                {(["LOW", "MEDIUM", "HIGH", "CRITICAL"] as const).map((p) => (
                  <label key={p} className="cursor-pointer">
                    <input
                      type="radio"
                      value={p}
                      {...register("priority")}
                      className="sr-only peer"
                    />
                    <div className="text-center text-xs py-2 border border-border rounded-md peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-colors">
                      {p}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Statut</label>
              <select
                {...register("status")}
                className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
              >
                <option value="TODO">À faire</option>
                <option value="IN_PROGRESS">En cours</option>
                <option value="REVIEW">En revue</option>
                <option value="DONE">Terminé</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                {...register("description")}
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
                placeholder="Détails de l'item..."
              />
            </div>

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
                {isEditMode ? "Enregistrer" : "Créer"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
