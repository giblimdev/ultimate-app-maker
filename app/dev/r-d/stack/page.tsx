// app/r&d/stack/page.tsx

///type : page
/*role :  Page de présentation de la stack technique du projet */
/*fonctionnement : Affiche les dépendances classées par catégorie, avec description et fonctionnement. */
//imports []
//exports []
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React from "react";
import Link from "next/link";
import {
  Package,
  Box,
  Code2,
  Sparkles,
  Terminal,
  ExternalLink,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/ui/code-block";

// ✅ Import des données depuis le fichier centralisé
import { stackItems, StackItem } from "./StackData";

// ============================================================
// Données statiques du package.json (pour l'affichage du bloc code)
// ============================================================
const packageData = {
  name: "food-brand",
  version: "0.1.0",
  private: true,
  scripts: {
    dev: "next dev",
    build: "prisma generate && next build",
    start: "next start",
  },
  dependencies: {
    "@better-auth/prisma-adapter": "^1.6.22",
    "@dnd-kit/core": "^6.3.1",
    "@dnd-kit/sortable": "^10.0.0",
    "@dnd-kit/utilities": "^3.2.2",
    "@hookform/resolvers": "^5.4.0",
    "@next-safe-action/adapter-react-hook-form": "^2.0.6",
    "@prisma/adapter-pg": "^7.8.0",
    "@prisma/client": "^7.8.0",
    "@tanstack/react-query": "^5.101.2",
    "@uploadthing/react": "^7.3.3",
    "better-auth": "^1.6.22",
    "class-variance-authority": "^0.7.1",
    clsx: "^2.1.1",
    "date-fns": "^4.4.0",
    "date-fns-tz": "^3.2.0",
    "framer-motion": "^12.42.0",
    "lucide-react": "^1.21.0",
    next: "16.2.9",
    "next-safe-action": "^8.5.5",
    "next-seo": "^7.2.0",
    "next-sitemap": "^4.2.3",
    "radix-ui": "^1.6.0",
    react: "19.2.4",
    "react-dom": "19.2.4",
    "react-hook-form": "^7.80.0",
    "react-syntax-highlighter": "^16.1.1",
    shadcn: "^4.12.0",
    sharp: "^0.35.2",
    sonner: "^2.0.7",
    "tailwind-merge": "^3.6.0",
    "tw-animate-css": "^1.4.0",
    uploadthing: "^7.7.4",
    zod: "^4.4.3",
    zustand: "^5.0.14",
  },
  devDependencies: {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    prisma: "^7.8.0",
    tailwindcss: "^4",
    typescript: "^5",
  },
};

// ============================================================
// Regroupement par catégorie à partir des données importées
// ============================================================
const categories = stackItems.reduce(
  (acc, item) => {
    const category = item.category || "Autre";
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  },
  {} as Record<string, StackItem[]>,
);

// ============================================================
// Composant principal
// ============================================================
export default function StackPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 relative overflow-hidden">
      {/* Effets de fond animés (Tailwind + animations CSS) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-fuchsia-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-full px-4 py-1.5 border border-white/10 mb-4">
            <Package className="h-4 w-4 text-fuchsia-400" />
            <span className="text-xs font-mono text-gray-300">stack.ts</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Stack Technique
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Découvrez les technologies qui alimentent{" "}
            <span className="text-fuchsia-400 font-semibold">Food Brand</span>.
          </p>
          <div className="flex justify-center gap-4 mt-4 text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <Box className="h-4 w-4" /> v{packageData.version}
            </span>
            <span className="flex items-center gap-1">
              <Code2 className="h-4 w-4" /> {stackItems.length} technologies
            </span>
          </div>
        </div>

        {/* Affichage par catégorie */}
        {Object.entries(categories).map(([category, items]) => (
          <div key={category} className="mb-10">
            <h2 className="text-2xl font-semibold text-white mb-4 border-b border-white/10 pb-2">
              {category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {items.map((item) => (
                <Card
                  key={item.name}
                  className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-fuchsia-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-fuchsia-500/5 group"
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <Code2 className="h-4 w-4 text-fuchsia-400 shrink-0" />
                        <CardTitle className="text-sm font-mono text-white truncate">
                          {item.name}
                        </CardTitle>
                      </div>
                      <Badge className="bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30">
                        {item.version}
                      </Badge>
                    </div>
                    <CardDescription className="text-xs text-gray-400">
                      {item.category}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-gray-300 leading-relaxed space-y-2">
                      <p>
                        <span className="text-fuchsia-300 font-medium">
                          Rôle :
                        </span>{" "}
                        {item.description || "Non renseigné"}
                      </p>
                      <p>
                        <span className="text-fuchsia-300 font-medium">
                          Fonctionnement :
                        </span>{" "}
                        {item.fonctionnement || "Non renseigné"}
                      </p>
                    </div>
                    <div className="mt-3 flex justify-end">
                      <Link
                        href={`https://www.npmjs.com/package/${item.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gray-400 hover:text-fuchsia-400 transition-colors flex items-center gap-1"
                      >
                        Documentation <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}

        {/* ============================================================
            Affichage du package.json complet
            ============================================================ */}
        <div className="mt-12">
          <Card className="bg-white/5 backdrop-blur-sm border-white/10">
            <CardHeader>
              <CardTitle className="text-white text-lg flex items-center gap-2">
                <Terminal className="h-5 w-5 text-fuchsia-400" />
                Extrait du package.json
              </CardTitle>
              <CardDescription className="text-gray-400">
                Configuration complète du projet – scripts, dépendances et
                versions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CodeBlock
                code={JSON.stringify(packageData, null, 2)}
                lang="json"
              />
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-xs text-gray-500 border-t border-white/5 pt-6">
          <span className="flex items-center justify-center gap-2">
            <Sparkles className="h-3 w-3 text-fuchsia-400" />
            Projet Food Brand – Stack mise à jour le{" "}
            {new Date().toLocaleDateString("fr-FR")}
          </span>
        </div>
      </div>

      {/* Animations via Tailwind + custom keyframes (gardé pour compatibilité) */}
      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.1);
          }
        }
        .animate-pulse {
          animation: pulse 4s ease-in-out infinite;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
