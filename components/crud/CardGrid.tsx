// components/crud/CardGrid.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CardGridProps<TData> {
  data: TData[];
  renderItem?: (item: TData) => React.ReactNode;
}

export function CardGrid<TData extends Record<string, any>>({
  data,
  renderItem,
}: CardGridProps<TData>) {
  if (data.length === 0) {
    return <p className="text-muted-foreground">Aucune donnée à afficher</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {data.map((item, index) => (
        <Card key={index} className="hover:shadow-lg transition">
          <CardHeader>
            <CardTitle>
              {renderItem ? renderItem(item) : item.name || item.id}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {item.description || "Aucune description"}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
