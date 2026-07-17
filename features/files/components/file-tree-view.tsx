"use client";

import { useState } from "react";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import {
  ChevronRight,
  ChevronDown,
  GripVertical,
  Pencil,
  Trash2,
  Folder,
  FolderOpen,
  FileCode,
  File as FileIcon,
  Paperclip,
} from "lucide-react";

interface FileTreeItem {
  id: string;
  name: string;
  type: "FILE" | "FOLDER";
  categoryFile?: string | null;
  fileType?: string | null;
  parentId?: string | null;
  itemScrumId?: string | null;
  children?: FileTreeItem[];
}

interface FileTreeViewProps {
  files: any[];
  onEditFile: (file: any) => void;
  onDeleteFile: (id: string) => void;
}

export function FileTreeView({
  files,
  onEditFile,
  onDeleteFile,
}: FileTreeViewProps) {
  const buildTree = (flatFiles: any[]): FileTreeItem[] => {
    const tree: FileTreeItem[] = [];
    const map = new Map<string, FileTreeItem>();

    flatFiles.forEach((file) => map.set(file.id, { ...file, children: [] }));
    flatFiles.forEach((file) => {
      if (file.parentId && map.has(file.parentId)) {
        map.get(file.parentId)!.children!.push(map.get(file.id)!);
      } else {
        tree.push(map.get(file.id)!);
      }
    });
    return tree;
  };

  const treeData = buildTree(files);

  return (
    <div className="space-y-1 text-sm">
      {treeData.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Folder className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-xs">Aucun fichier ou dossier pour le moment.</p>
        </div>
      ) : (
        treeData.map((node) => (
          <FileTreeNode
            key={node.id}
            node={node}
            level={0}
            onEditFile={onEditFile}
            onDeleteFile={onDeleteFile}
          />
        ))
      )}
    </div>
  );
}

function FileTreeNode({ node, level, onEditFile, onDeleteFile }: any) {
  const [isOpen, setIsOpen] = useState(true);
  const hasChildren = node.children && node.children.length > 0;
  const isFolder = node.type === "FOLDER";
  const isLinkedToTask = !!node.itemScrumId;

  // Configuration Draggable (pour glisser)
  const {
    attributes,
    listeners,
    setNodeRef: setDraggableRef,
    transform,
    isDragging,
  } = useDraggable({ id: node.id });

  // Configuration Droppable (pour recevoir le dépôt)
  // Uniquement si c'est un dossier, on ne peut pas déposer un fichier dans un fichier
  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: node.id,
    disabled: !isFolder,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
    backgroundColor:
      isOver && isFolder ? "rgba(59, 130, 246, 0.1)" : "transparent",
    borderRadius: "4px",
  };

  // Configuration visuelle selon la catégorie
  const categoryColors: Record<string, string> = {
    PAGE: "text-green-600 bg-green-50 border-green-200",
    COMPONENT: "text-blue-600 bg-blue-50 border-blue-200",
    HOOK: "text-purple-600 bg-purple-50 border-purple-200",
    ACTION: "text-orange-600 bg-orange-50 border-orange-200",
    STORE: "text-red-600 bg-red-50 border-red-200",
    SERVICE: "text-indigo-600 bg-indigo-50 border-indigo-200",
  };

  const categoryColor = node.categoryFile
    ? categoryColors[node.categoryFile] ||
      "text-gray-600 bg-gray-50 border-gray-200"
    : null;

  return (
    <div style={style}>
      <div
        ref={setDroppableRef} // Zone de dépôt (si dossier)
        className={`group flex items-center gap-2 py-1.5 px-2 transition-colors cursor-pointer ${isOver && isFolder ? "border border-primary" : "border border-transparent hover:bg-muted/50"}`}
        style={{ paddingLeft: `${level * 20 + 8}px` }}
        onClick={() => hasChildren && setIsOpen(!isOpen)}
      >
        {/* Poignée de glissement (Draggable) */}
        <button
          {...attributes}
          {...listeners}
          ref={setDraggableRef}
          className="cursor-grab active:cursor-grabbing text-muted-foreground/50 hover:text-foreground touch-none"
          onClick={(e: any) => e.stopPropagation()}
        >
          <GripVertical className="w-4 h-4" />
        </button>

        {/* Icône Dossier / Fichier & Chevron */}
        {isFolder ? (
          <div className="flex items-center text-yellow-500">
            {hasChildren ? (
              isOpen ? (
                <ChevronDown className="w-4 h-4 mr-1 text-muted-foreground" />
              ) : (
                <ChevronRight className="w-4 h-4 mr-1 text-muted-foreground" />
              )
            ) : (
              <span className="w-4 mr-1" />
            )}
            {isOpen ? (
              <FolderOpen className="w-4 h-4" />
            ) : (
              <Folder className="w-4 h-4" />
            )}
          </div>
        ) : (
          <div className="flex items-center text-gray-400">
            <span className="w-4 mr-1" />{" "}
            {/* Espace pour aligner avec les dossiers */}
            {node.fileType === "TS" ||
            node.fileType === "TSX" ||
            node.fileType === "JS" ? (
              <FileCode className="w-4 h-4 text-blue-500" />
            ) : (
              <FileIcon className="w-4 h-4" />
            )}
          </div>
        )}

        {/* Nom du fichier/dossier */}
        <span
          className={`flex-1 truncate ${isFolder ? "font-semibold text-foreground" : "font-normal text-foreground/80"}`}
        >
          {node.name}
        </span>

        {/* Badge de catégorie (si c'est un fichier) */}
        {!isFolder && categoryColor && (
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${categoryColor}`}
          >
            {node.categoryFile}
          </span>
        )}

        {/* Indicateur de liaison Scrum */}
        {isLinkedToTask && (
          <span
            className="flex items-center text-green-600"
            title="Lié à une tâche Scrum"
          >
            <Paperclip className="w-3.5 h-3.5" />
          </span>
        )}

        {/* Boutons d'action au survol */}
        <div className="opacity-0 group-hover:opacity-100 flex items-center transition-opacity">
          <button
            onClick={(e: any) => {
              e.stopPropagation();
              onEditFile(node);
            }}
            className="p-1 text-muted-foreground hover:text-blue-600"
            title="Modifier"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={(e: any) => {
              e.stopPropagation();
              onDeleteFile(node.id);
            }}
            className="p-1 text-muted-foreground hover:text-red-600"
            title="Supprimer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Enfants (Récursion) */}
      {isFolder && hasChildren && isOpen && (
        <div className="border-l border-border/50 ml-4 pl-1 mt-0.5">
          {node.children!.map((child: any) => (
            <FileTreeNode
              key={child.id}
              node={child}
              level={1}
              onEditFile={onEditFile}
              onDeleteFile={onDeleteFile}
            />
          ))}
        </div>
      )}
    </div>
  );
}
