"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { FileTreeView } from "./file-tree-view";
import { FileForm } from "./file-form";
import { Plus } from "lucide-react";
import { updateFileParent, deleteFile } from "../actions/file-actions";

interface FileManagerProps {
  initialFiles: any[];
}

export function FileManager({ initialFiles }: FileManagerProps) {
  const [files, setFiles] = useState(initialFiles);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [fileToEdit, setFileToEdit] = useState<any | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  // --- Create ---
  const handleAddRoot = () => {
    setFileToEdit(null);
    setIsFormOpen(true);
  };

  const handleFileCreated = (newFiles: any[]) => {
    // On ajoute les nouveaux fichiers (qu'il y en ait 1 ou plusieurs via le JSON)
    setFiles((prev) => [...prev, ...newFiles]);
    setIsFormOpen(false);
    setFileToEdit(null);
  };

  // --- Update ---
  const handleEditFile = (file: any) => {
    setFileToEdit(file);
    setIsFormOpen(true);
  };

  const handleFileUpdated = (updatedFile: any) => {
    setFiles((prev) =>
      prev.map((file) => (file.id === updatedFile.id ? updatedFile : file)),
    );
    setIsFormOpen(false);
    setFileToEdit(null);
  };

  // --- Delete ---
  const handleDeleteFile = async (id: string) => {
    if (
      !confirm(
        "Voulez-vous vraiment supprimer ce fichier ? (Ses enfants deviendront racines).",
      )
    )
      return;

    // Optimistic UI : on retire l'item localement
    setFiles((prev) => prev.filter((file) => file.id !== id));

    try {
      await deleteFile({ id });
    } catch (error) {
      console.error("Erreur lors de la suppression du fichier:", error);
      // En cas d'erreur, on pourrait recharger les données
    }
  };

  // --- DnD (Changer de dossier parent) ---
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const draggedFileId = active.id as string;
    const targetFolderId = over.id as string;

    // Optimistic UI : on met à jour le parentId localement
    setFiles((prev) =>
      prev.map((file) =>
        file.id === draggedFileId
          ? { ...file, parentId: targetFolderId }
          : file,
      ),
    );

    try {
      await updateFileParent({
        fileId: draggedFileId,
        newParentId: targetFolderId,
      });
    } catch (error) {
      console.error("Erreur lors du déplacement du fichier:", error);
      setFiles(initialFiles); // Rollback en cas d'erreur
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-lg">Arborescence Technique</h2>
        <button
          onClick={handleAddRoot}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Nouveau Fichier/Dossier
        </button>
      </div>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="bg-background border border-border rounded-xl p-4 min-h-[200px]">
          <FileTreeView
            files={files}
            onEditFile={handleEditFile}
            onDeleteFile={handleDeleteFile}
          />
        </div>
      </DndContext>

      {isFormOpen && (
        <FileForm
          itemScrumId={fileToEdit?.itemScrumId || ""} // Vide si non lié à une tâche
          onClose={() => {
            setIsFormOpen(false);
            setFileToEdit(null);
          }}
          onFilesCreated={handleFileCreated}
        />
      )}
    </div>
  );
}
