// app/workspace/RoadmapDisplay.tsx

"use client";

import { roadmapData, type RoadmapItem } from "./DevWorkspaceRoadMap";

export function RoadmapDisplay() {
  const phases = [...new Set(roadmapData.map((item) => item.phase))];

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">🚀 Roadmap - Module Workspace</h1>
      {phases.map((phase) => {
        const items = roadmapData.filter((item) => item.phase === phase);
        const total = items.length;
        const done = items.filter((i) => i.status === "✅ Fait").length;

        return (
          <div key={phase} className="border rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">{phase}</h2>
              <span className="text-sm text-muted-foreground">
                {done}/{total} terminé
              </span>
            </div>
            <div className="space-y-2">
              {items.map((item) => (
                <div
                  key={item.filePath}
                  className="flex items-center justify-between p-2 bg-muted/50 rounded"
                >
                  <div>
                    <span className="font-mono text-sm">{item.filePath}</span>
                    {item.description && (
                      <span className="ml-3 text-sm text-muted-foreground">
                        — {item.description}
                      </span>
                    )}
                  </div>
                  <span className="text-sm">{item.status}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
