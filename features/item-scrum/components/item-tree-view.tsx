"use client";

import { useState } from "react";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import {
  ChevronRight,
  ChevronDown,
  CircleDot,
  Square,
  List,
  Plus,
  GripVertical,
  Pencil,
  Trash2,
} from "lucide-react";

interface TreeItem {
  id: string;
  name: string;
  type: string;
  parentId: string | null;
  children?: TreeItem[];
}

interface ItemTreeViewProps {
  items: any[];
  onAddChild: (parentId: string, type: "USERSTORY" | "TASK") => void;
  onEditItem: (item: any) => void; // Nouveau
  onDeleteItem: (id: string) => void; // Nouveau
}

export function ItemTreeView({
  items,
  onAddChild,
  onEditItem,
  onDeleteItem,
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
    <div className="space-y-1 text-sm">
      {treeData.length === 0 ? (
        <p className="text-muted-foreground italic text-xs">
          Aucun Epic pour le moment.
        </p>
      ) : (
        treeData.map((node) => (
          <TreeNode
            key={node.id}
            node={node}
            level={0}
            onAddChild={onAddChild}
            onEditItem={onEditItem}
            onDeleteItem={onDeleteItem}
          />
        ))
      )}
    </div>
  );
}

function TreeNode({ node, level, onAddChild, onEditItem, onDeleteItem }: any) {
  const [isOpen, setIsOpen] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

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
    backgroundColor: isOver ? "rgba(59, 130, 246, 0.1)" : "transparent",
    borderRadius: "4px",
  };

  const getIcon = () => {
    switch (node.type) {
      case "EPIC":
        return <Square className="w-3 h-3 text-purple-500" />;
      case "USERSTORY":
        return <CircleDot className="w-3 h-3 text-blue-500" />;
      case "TASK":
        return <List className="w-3 h-3 text-gray-500" />;
      default:
        return <List className="w-3 h-3" />;
    }
  };

  return (
    <div>
      <div
        ref={setDroppableRef}
        style={style}
        className="group flex items-center gap-1 py-1.5 px-2 transition-colors cursor-pointer"
        onClick={() => hasChildren && setIsOpen(!isOpen)}
      >
        <button
          {...attributes}
          {...listeners}
          ref={setDraggableRef}
          className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground touch-none"
          onClick={(e: any) => e.stopPropagation()}
        >
          <GripVertical className="w-3 h-3" />
        </button>

        {hasChildren ? (
          isOpen ? (
            <ChevronDown className="w-3 h-3 text-muted-foreground" />
          ) : (
            <ChevronRight className="w-3 h-3 text-muted-foreground" />
          )
        ) : (
          <span className="w-3 h-3" />
        )}
        {getIcon()}
        <span className="ml-1 flex-1 truncate">{node.name}</span>

        {/* Boutons d'action au survol */}
        <div className="opacity-0 group-hover:opacity-100 flex items-center transition-opacity">
          {node.type === "EPIC" && (
            <button
              onClick={(e: any) => {
                e.stopPropagation();
                onAddChild(node.id, "USERSTORY");
              }}
              className="text-blue-500 hover:text-blue-700 p-1"
              title="Ajouter une US"
            >
              <Plus className="w-3 h-3" />
            </button>
          )}
          {node.type === "USERSTORY" && (
            <button
              onClick={(e: any) => {
                e.stopPropagation();
                onAddChild(node.id, "TASK");
              }}
              className="text-gray-500 hover:text-gray-700 p-1"
              title="Ajouter une Task"
            >
              <Plus className="w-3 h-3" />
            </button>
          )}

          <button
            onClick={(e: any) => {
              e.stopPropagation();
              onEditItem(node);
            }}
            className="text-gray-500 hover:text-blue-600 p-1"
            title="Modifier"
          >
            <Pencil className="w-3 h-3" />
          </button>

          <button
            onClick={(e: any) => {
              e.stopPropagation();
              onDeleteItem(node.id);
            }}
            className="text-gray-500 hover:text-red-600 p-1"
            title="Supprimer"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {hasChildren && isOpen && (
        <div>
          {node.children!.map((child: any) => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              onAddChild={onAddChild}
              onEditItem={onEditItem}
              onDeleteItem={onDeleteItem}
            />
          ))}
        </div>
      )}
    </div>
  );
}
