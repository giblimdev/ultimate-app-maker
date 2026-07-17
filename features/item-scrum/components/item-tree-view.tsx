"use client";

import { useState } from "react";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import {
  ChevronRight,
  ChevronDown,
  Plus,
  GripVertical,
  Pencil,
  Trash2,
  Package,
  Target,
  CheckSquare,
  Circle,
  FilePlus,
  Paperclip,
} from "lucide-react";

interface TreeItem {
  id: string;
  name: string;
  type: string;
  priority: string | null;
  status: string | null;
  parentId: string | null;
  linkedFiles?: any[];
  children?: TreeItem[];
}

interface ItemTreeViewProps {
  items: any[];
  onAddChild: (parentId: string, type: "USERSTORY" | "TASK") => void;
  onEditItem: (item: any) => void;
  onDeleteItem: (id: string) => void;
  onLinkCode: (itemId: string) => void;
}

export function ItemTreeView({
  items,
  onAddChild,
  onEditItem,
  onDeleteItem,
  onLinkCode,
}: ItemTreeViewProps) {
  const buildTree = (flatItems: any[]): TreeItem[] => {
    const tree: TreeItem[] = [];
    const map = new Map<string, TreeItem>();

    flatItems.forEach((item) => map.set(item.id, { ...item, children: [] }));
    flatItems.forEach((item) => {
      if (item.parentId && map.has(item.parentId)) {
        map.get(item.parentId)!.children!.push(map.get(item.id)!);
      } else {
        tree.push(map.get(item.id)!);
      }
    });
    return tree;
  };

  const treeData = buildTree(items);

  return (
    <div className="space-y-2 text-sm">
      {treeData.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Package className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-xs">
            Aucun Epic pour le moment. Cliquez sur "Nouvel Epic".
          </p>
        </div>
      ) : (
        treeData.map((node) => (
          <TreeNode
            key={node.id}
            node={node}
            level={0}
            onAddChild={onAddChild}
            onEditItem={onEditItem}
            onDeleteItem={onDeleteItem}
            onLinkCode={onLinkCode}
          />
        ))
      )}
    </div>
  );
}

function TreeNode({
  node,
  level,
  onAddChild,
  onEditItem,
  onDeleteItem,
  onLinkCode,
}: any) {
  const [isOpen, setIsOpen] = useState(true);
  const hasChildren = node.children && node.children.length > 0;
  const hasLinkedFiles = node.linkedFiles && node.linkedFiles.length > 0;

  const {
    attributes,
    listeners,
    setNodeRef: setDraggableRef,
    transform,
    isDragging,
  } = useDraggable({ id: node.id });
  const { setNodeRef: setDroppableRef, isOver } = useDroppable({ id: node.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
  };

  // Configuration visuelle enrichie par type
  const typeConfig = {
    EPIC: {
      icon: Package,
      label: "EPIC",
      badgeColor: "text-purple-700 bg-purple-100 border-purple-300",
      cardStyle: "bg-purple-50/80 border-purple-200 shadow-sm",
      size: "py-2.5 px-3 text-base",
      fontWeight: "font-bold",
      borderAccent: "border-l-4 border-purple-500",
    },
    USERSTORY: {
      icon: Target,
      label: "US",
      badgeColor: "text-blue-700 bg-blue-100 border-blue-300",
      cardStyle: "bg-blue-50/70 border-blue-200",
      size: "py-2 px-2.5 text-sm",
      fontWeight: "font-semibold",
      borderAccent: "border-l-4 border-blue-400",
    },
    TASK: {
      icon: CheckSquare,
      label: "TASK",
      badgeColor: "text-gray-700 bg-gray-100 border-gray-300",
      cardStyle: "bg-gray-50/60 border-gray-200",
      size: "py-1.5 px-2.5 text-xs",
      fontWeight: "font-medium",
      borderAccent: "border-l-4 border-gray-400",
    },
  };

  const config =
    typeConfig[node.type as keyof typeof typeConfig] || typeConfig.TASK;
  const Icon = config.icon;

  const priorityColors: Record<string, string> = {
    LOW: "bg-gray-100 text-gray-600",
    MEDIUM: "bg-blue-100 text-blue-600",
    HIGH: "bg-orange-100 text-orange-600",
    CRITICAL: "bg-red-100 text-red-600",
  };

  return (
    <div style={style}>
      {/* Carte principale avec styles dynamiques */}
      <div
        ref={setDroppableRef}
        className={`
          group flex items-center gap-2 rounded-md transition-all
          ${config.cardStyle}
          ${config.size}
          ${config.fontWeight}
          ${config.borderAccent}
          ${isOver ? "ring-2 ring-primary ring-offset-1" : ""}
          hover:shadow-md
        `}
        style={{ marginLeft: `${level * 20}px` }}
      >
        {/* Poignée de glissement */}
        <button
          {...attributes}
          {...listeners}
          ref={setDraggableRef}
          className="cursor-grab active:cursor-grabbing text-muted-foreground/50 hover:text-foreground touch-none"
          onClick={(e: any) => e.stopPropagation()}
        >
          <GripVertical className="w-4 h-4" />
        </button>

        {/* Chevron de déploiement */}
        <button
          onClick={() => hasChildren && setIsOpen(!isOpen)}
          className="text-muted-foreground hover:text-foreground"
        >
          {hasChildren ? (
            isOpen ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )
          ) : (
            <Circle className="w-1 h-1 fill-current mx-1.5" />
          )}
        </button>

        {/* Badge du type (agrandi) */}
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold uppercase ${config.badgeColor}`}
        >
          <Icon className="w-4 h-4" />
          {config.label}
        </div>

        {/* Nom de l'item */}
        <span className="flex-1 truncate text-foreground/90">{node.name}</span>

        {/* Indicateur de fichiers liés */}
        {hasLinkedFiles && (
          <span
            className="flex items-center text-green-600"
            title={`${node.linkedFiles.length} fichier(s) lié(s)`}
          >
            <Paperclip className="w-3.5 h-3.5" />
          </span>
        )}

        {/* Badge de priorité */}
        {node.priority && (
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${priorityColors[node.priority]}`}
          >
            {node.priority}
          </span>
        )}

        {/* Boutons d'action au survol */}
        <div className="opacity-0 group-hover:opacity-100 flex items-center transition-opacity">
          {node.type === "EPIC" && (
            <button
              onClick={(e: any) => {
                e.stopPropagation();
                onAddChild(node.id, "USERSTORY");
              }}
              className="p-1 text-muted-foreground hover:text-blue-600"
              title="Ajouter une User Story"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          )}
          {node.type === "USERSTORY" && (
            <button
              onClick={(e: any) => {
                e.stopPropagation();
                onAddChild(node.id, "TASK");
              }}
              className="p-1 text-muted-foreground hover:text-blue-600"
              title="Ajouter une Tâche"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Bouton pour lier du code */}
          <button
            onClick={(e: any) => {
              e.stopPropagation();
              onLinkCode(node.id);
            }}
            className="p-1 text-muted-foreground hover:text-green-600"
            title="Lier du code / des fichiers"
          >
            <FilePlus className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={(e: any) => {
              e.stopPropagation();
              onEditItem(node);
            }}
            className="p-1 text-muted-foreground hover:text-blue-600"
            title="Modifier"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={(e: any) => {
              e.stopPropagation();
              onDeleteItem(node.id);
            }}
            className="p-1 text-muted-foreground hover:text-red-600"
            title="Supprimer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Enfants (récursion) */}
      {hasChildren && isOpen && (
        <div className="border-l border-border/50 ml-4 pl-2 mt-1 space-y-1">
          {node.children!.map((child: any) => (
            <TreeNode
              key={child.id}
              node={child}
              level={1}
              onAddChild={onAddChild}
              onEditItem={onEditItem}
              onDeleteItem={onDeleteItem}
              onLinkCode={onLinkCode}
            />
          ))}
        </div>
      )}
    </div>
  );
}
