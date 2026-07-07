// features/team/components/TeamRoadMap.tsx
"use client";

import {
  roadMapSteps,
  getRoadMapProgress,
  getFileStatus,
} from "./RoadMapTeamDev";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Circle, ArrowRight } from "lucide-react";

export default function TeamRoadMap() {
  const progress = getRoadMapProgress();

  const getStepStatus = (step: any) => {
    if (step.isReused) return "reused";
    const allDone = step.files.every(
      (file: string) => getFileStatus(file) === "done",
    );
    const someDev = step.files.some(
      (file: string) => getFileStatus(file) === "dev",
    );
    return allDone ? "done" : someDev ? "dev" : "todo";
  };

  return (
    <div className="space-y-8">
      {/* En-tête + Progression Globale */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            🗺️ Roadmap - Module Team
          </CardTitle>
          <CardDescription>
            Suivi du développement du module Team ({progress.total} fichiers à
            développer)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">Progression globale</span>
            <span className="text-sm font-semibold">
              {progress.done} / {progress.total} terminés
            </span>
          </div>
          <Progress
            value={(progress.done / progress.total) * 100}
            className="h-3"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm">
            <div>
              <p className="text-muted-foreground">À faire</p>
              <p className="text-2xl font-bold text-orange-600">
                {progress.todo}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">En cours</p>
              <p className="text-2xl font-bold text-blue-600">
                {progress.inProgress}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Terminés</p>
              <p className="text-2xl font-bold text-green-600">
                {progress.done}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Réutilisés</p>
              <p className="text-2xl font-bold text-purple-600">
                {roadMapSteps.filter((s) => s.isReused).length}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des étapes */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Étapes de développement</h2>

        {roadMapSteps.map((step, index) => {
          const status = getStepStatus(step);
          const isDone = status === "done";
          const isReused = step.isReused;

          return (
            <Card
              key={step.id}
              className={`transition-all ${isDone ? "border-green-500/30 bg-green-50/50" : ""}`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {isReused ? (
                      <Badge variant="secondary">Réutilisé</Badge>
                    ) : isDone ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    ) : (
                      <Circle className="w-6 h-6 text-muted-foreground" />
                    )}

                    <div>
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                      <CardDescription className="mt-1">
                        {step.description}
                      </CardDescription>
                    </div>
                  </div>

                  <div className="text-right">
                    {step.estimatedTime && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {step.estimatedTime}
                      </div>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                {/* Fichiers */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground mb-2">
                    Fichiers concernés :
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {step.files.map((file) => {
                      const fileStatus = getFileStatus(file);
                      return (
                        <div
                          key={file}
                          className="flex items-center justify-between bg-muted/50 rounded-lg px-3 py-2 text-sm"
                        >
                          <span className="font-mono text-xs truncate max-w-[280px]">
                            {file}
                          </span>
                          <Badge
                            variant={
                              fileStatus === "done"
                                ? "default"
                                : fileStatus === "dev"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {fileStatus === "done"
                              ? "✅ Fait"
                              : fileStatus === "dev"
                                ? "🔨 En cours"
                                : "⏳ À faire"}
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Dépendances */}
                {step.dependsOn && step.dependsOn.length > 0 && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <ArrowRight className="w-4 h-4" />
                    Dépend de : {step.dependsOn.join(", ")}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
