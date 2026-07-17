"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Loader2, Braces, FilePlus } from "lucide-react";
import { createFile, bulkCreateFiles } from "../actions/file-actions";

// Schéma de validation pour un fichier unique
const fileSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  type: z.enum(["FILE", "FOLDER"]),
  path: z.string().min(1, "Le chemin est requis"),
  categoryFile: z
    .enum([
      "PAGE",
      "COMPONENT",
      "ACTION",
      "HOOK",
      "STORE",
      "UTIL",
      "SERVICE",
      "STYLE",
      "CONFIG",
      "OTHER",
    ])
    .optional()
    .nullable(),
  fileType: z.string().optional().nullable(), // ex: TS, TSX
  description: z.string().optional().nullable(),
});

type FileFormValues = z.infer<typeof fileSchema>;

interface FileFormProps {
  itemScrumId: string; // ID de la tâche scurm à laquelle lier les fichiers
  onClose: () => void;
  onFilesCreated: (newFiles: any[]) => void;
}

export function FileForm({
  itemScrumId,
  onClose,
  onFilesCreated,
}: FileFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isJsonMode, setIsJsonMode] = useState(false);
  const [jsonText, setJsonText] = useState("");
  const [jsonError, setJsonError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FileFormValues>({
    resolver: zodResolver(fileSchema),
    defaultValues: {
      name: "",
      type: "FILE",
      path: "src/",
      categoryFile: "COMPONENT",
      fileType: "TSX",
      description: "",
    },
  });

  // Soumission du mode formulaire classique
  const onSubmit = async (data: FileFormValues) => {
    setIsSubmitting(true);
    try {
      const res = await createFile({
        ...data,
        itemScrumId,
      });

      if (res?.data?.success && res.data.file) {
        onFilesCreated([res.data.file]);
        onClose();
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

      const res = await bulkCreateFiles({ itemScrumId, files: parsedData });

      if (res?.data?.success) {
        // On ne récupère pas les objets créés avec createMany,
        // donc on passe juste un tableau vide ou on ferme simplement.
        onFilesCreated([]);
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

  // Template JSON par défaut pour guider l'utilisateur
  const defaultJsonTemplate = JSON.stringify(
    [
      {
        name: "useCart.ts",
        type: "FILE",
        path: "src/features/cart/hooks/useCart.ts",
        categoryFile: "HOOK",
        fileType: "TS",
        description: "Hook pour gérer le panier",
      },
      {
        name: "CartButton.tsx",
        type: "FILE",
        path: "src/features/cart/components/CartButton.tsx",
        categoryFile: "COMPONENT",
        fileType: "TSX",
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
          <div className="flex items-center gap-2">
            <FilePlus className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold">Lier du code à la tâche</h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Bouton de bascule JSON */}
            <button
              type="button"
              onClick={() => setIsJsonMode(!isJsonMode)}
              className={`flex items-center gap-1 px-2 py-1 text-xs rounded-md border transition-colors ${isJsonMode ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-muted"}`}
            >
              <Braces className="w-3 h-3" /> JSON
            </button>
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
                Importer un tableau de fichiers JSON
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
                Les fichiers seront automatiquement liés à la tâche Scrum
                actuelle.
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
                Importer les fichiers
              </button>
            </div>
          </div>
        ) : (
          /* MODE FORMULAIRE CLASSIQUE */
          <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
            {/* Champ caché pour itemScrumId (géré automatiquement par la prop) */}
            <input type="hidden" {...register("description")} />

            <div>
              <label className="block text-sm font-medium mb-1">
                Nom du fichier / dossier *
              </label>
              <input
                {...register("name")}
                type="text"
                autoFocus
                className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
                placeholder="Ex: useCart.ts ou components/"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Type *</label>
                <select
                  {...register("type")}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
                >
                  <option value="FILE">Fichier</option>
                  <option value="FOLDER">Dossier</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Extension
                </label>
                <input
                  {...register("fileType")}
                  type="text"
                  className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
                  placeholder="TS, TSX, CSS..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Chemin (Path) *
              </label>
              <input
                {...register("path")}
                type="text"
                className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none font-mono text-sm"
                placeholder="src/features/cart/"
              />
              {errors.path && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.path.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Catégorie
              </label>
              <select
                {...register("categoryFile")}
                className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
              >
                <option value="COMPONENT">Component</option>
                <option value="PAGE">Page</option>
                <option value="HOOK">Hook</option>
                <option value="ACTION">Action</option>
                <option value="STORE">Store</option>
                <option value="SERVICE">Service</option>
                <option value="UTIL">Util</option>
                <option value="STYLE">Style</option>
                <option value="CONFIG">Config</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                {...register("description")}
                rows={2}
                className="w-full px-3 py-2 border border-border rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none"
                placeholder="Rôle de ce fichier..."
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
                Lier le fichier
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
