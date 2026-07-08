// components/crud/TreeView.tsx

import { useState } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";

interface TreeViewProps<TData> {
  data: TData[];
  rowKey: string;
  childrenKey?: keyof TData;
  renderItem?: (item: TData) => React.ReactNode;
}

export function TreeView<TData extends Record<string, any>>({
  data,
  rowKey,
  childrenKey,
  renderItem,
}: TreeViewProps<TData>) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    const newExpanded = new Set(expanded);
    if (newExpanded.has(id)) newExpanded.delete(id);
    else newExpanded.add(id);
    setExpanded(newExpanded);
  };

  const renderNode = (item: TData) => {
    const id = String(item[rowKey]);
    const children = childrenKey
      ? (item[childrenKey] as TData[] | undefined)
      : undefined;
    const hasChildren = children && children.length > 0;

    return (
      <li key={id} className="ml-4">
        <div className="flex items-center gap-1 py-1">
          {hasChildren && (
            <button onClick={() => toggle(id)} className="p-1">
              {expanded.has(id) ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </button>
          )}
          <span>{renderItem ? renderItem(item) : item.name || id}</span>
        </div>
        {hasChildren && expanded.has(id) && (
          <ul>{children.map((child) => renderNode(child))}</ul>
        )}
      </li>
    );
  };

  if (data.length === 0) {
    return <p className="text-muted-foreground">Aucune donnée à afficher</p>;
  }

  return <ul className="space-y-1">{data.map((item) => renderNode(item))}</ul>;
}
