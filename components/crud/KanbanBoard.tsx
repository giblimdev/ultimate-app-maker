// components/crud/KanbanBoard.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface KanbanBoardProps<TData> {
  data: TData[];
  groupBy: keyof TData;
  renderItem?: (item: TData) => React.ReactNode;
}

export function KanbanBoard<TData extends Record<string, any>>({
  data,
  groupBy,
  renderItem,
}: KanbanBoardProps<TData>) {
  // Grouper les données par la clé spécifiée
  const groups = data.reduce(
    (acc, item) => {
      const key = String(item[groupBy] || "Autre");
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    },
    {} as Record<string, TData[]>,
  );

  if (data.length === 0) {
    return <p className="text-muted-foreground">Aucune donnée à afficher</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Object.entries(groups).map(([group, items]) => (
        <div key={group} className="bg-muted/50 p-3 rounded-lg">
          <h3 className="font-semibold text-sm mb-2 capitalize">{group}</h3>
          <div className="space-y-2">
            {items.map((item, idx) => (
              <Card key={idx} className="bg-background">
                <CardContent className="p-3">
                  {renderItem ? renderItem(item) : item.name || item.id}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
