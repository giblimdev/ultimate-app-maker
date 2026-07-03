//@/app/dev/helper/CommandPalette.tsx

//type : component
/*role : Affiche la palette de commandes Next.js, Prisma, GitHub */
/*fonctionnement : Présente les commandes essentielles pour Next.js, Prisma et GitHub avec des exemples */
//imports []
//exports [CommandPalette]
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React from "react";
import {
  Terminal,
  Server,
  Database,
  GitBranch,
  GitPullRequest,
  GitCommit,
  GitMerge,
  Package,
  Code2,
  Rocket,
  Zap,
  CheckCircle,
  Copy,
  ExternalLink,
  FolderOpen,
  FileCode,
  Cloud,
  Shield,
  Key,
  Lock,
  Users,
  Settings,
  Wrench,
  Sparkles,
} from "lucide-react";

function CommandPalette() {
  const nextCommands = [
    {
      command: "npx create-next-app@latest mon-app",
      description: "Créer une nouvelle application Next.js",
      icon: Rocket,
    },
    {
      command: "npm run dev",
      description: "Lancer le serveur de développement",
      icon: Terminal,
    },
    {
      command: "npm run build",
      description: "Compiler l'application pour la production",
      icon: Package,
    },
    {
      command: "npm run start",
      description: "Lancer le serveur de production",
      icon: Server,
    },
    {
      command: "npm run lint",
      description: "Vérifier le code avec ESLint",
      icon: CheckCircle,
    },
    {
      command: "next build && next export",
      description: "Générer une version statique (SSG)",
      icon: FileCode,
    },
  ];

  const prismaCommands = [
    {
      command: "npx prisma init",
      description: "Initialiser Prisma dans le projet",
      icon: Database,
    },
    {
      command: "npx prisma generate",
      description: "Générer le client Prisma",
      icon: Code2,
    },
    {
      command: "npx prisma db pull",
      description: "Importer le schéma de la base de données",
      icon: Cloud,
    },
    {
      command: "npx prisma db push",
      description: "Pousser le schéma vers la base de données",
      icon: Database,
    },
    {
      command: "npx prisma migrate dev --name init",
      description: "Créer une migration de développement",
      icon: GitBranch,
    },
    {
      command: "npx prisma migrate deploy",
      description: "Appliquer les migrations en production",
      icon: Rocket,
    },
    {
      command: "npx prisma studio",
      description: "Ouvrir Prisma Studio (interface graphique)",
      icon: FolderOpen,
    },
    {
      command: "npx prisma format",
      description: "Formater le fichier schema.prisma",
      icon: Wrench,
    },
  ];

  const githubCommands = [
    {
      command: "git init",
      description: "Initialiser un dépôt Git",
      icon: GitBranch,
    },
    {
      command: "git add .",
      description: "Ajouter tous les fichiers au staging",
      icon: FileCode,
    },
    {
      command: "git commit -m 'message'",
      description: "Créer un commit avec un message",
      icon: GitCommit,
    },
    {
      command: "git push origin main",
      description: "Pousser les changements vers le dépôt distant",
      icon: Rocket,
    },
    {
      command: "git pull origin main",
      description: "Récupérer les changements du dépôt distant",
      icon: Cloud,
    },
    {
      command: "git branch feature/nom",
      description: "Créer une nouvelle branche",
      icon: GitBranch,
    },
    {
      command: "git checkout feature/nom",
      description: "Changer de branche",
      icon: GitBranch,
    },
    {
      command: "git merge feature/nom",
      description: "Fusionner une branche",
      icon: GitMerge,
    },
    {
      command: "git status",
      description: "Vérifier l'état du dépôt",
      icon: CheckCircle,
    },
    {
      command: "git log --oneline",
      description: "Afficher l'historique des commits",
      icon: GitCommit,
    },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="p-6 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl text-white shadow-lg shadow-blue-500/25">
          <Terminal className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Command Palette
        </h1>
        <span className="text-xs text-gray-400 ml-2">
          Next.js · Prisma · GitHub
        </span>
      </div>

      {/* Next.js Commands */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-blue-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl text-white shadow-lg shadow-blue-500/25">
            <Server className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Next.js
          </h2>
          <span className="text-xs text-gray-400 ml-2">
            {nextCommands.length} commandes
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {nextCommands.map(({ command, description, icon: Icon }) => (
            <div
              key={command}
              className="p-4 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-xl border border-blue-100/50 dark:border-blue-800/30 group hover:border-blue-300 dark:hover:border-blue-700 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <code className="text-sm font-mono text-gray-800 dark:text-gray-200">
                      {command}
                    </code>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(command)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg"
                >
                  <Copy className="w-4 h-4 text-gray-400 hover:text-blue-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Prisma Commands */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-emerald-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl text-white shadow-lg shadow-emerald-500/25">
            <Database className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Prisma
          </h2>
          <span className="text-xs text-gray-400 ml-2">
            {prismaCommands.length} commandes
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {prismaCommands.map(({ command, description, icon: Icon }) => (
            <div
              key={command}
              className="p-4 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-xl border border-emerald-100/50 dark:border-emerald-800/30 group hover:border-emerald-300 dark:hover:border-emerald-700 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                    <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <code className="text-sm font-mono text-gray-800 dark:text-gray-200">
                      {command}
                    </code>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(command)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded-lg"
                >
                  <Copy className="w-4 h-4 text-gray-400 hover:text-emerald-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GitHub Commands */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-orange-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl text-white shadow-lg shadow-orange-500/25">
            <GitBranch className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
            GitHub / Git
          </h2>
          <span className="text-xs text-gray-400 ml-2">
            {githubCommands.length} commandes
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {githubCommands.map(({ command, description, icon: Icon }) => (
            <div
              key={command}
              className="p-4 bg-gradient-to-br from-orange-50/50 to-amber-50/50 dark:from-orange-950/20 dark:to-amber-950/20 rounded-xl border border-orange-100/50 dark:border-orange-800/30 group hover:border-orange-300 dark:hover:border-orange-700 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                    <Icon className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <code className="text-sm font-mono text-gray-800 dark:text-gray-200">
                      {command}
                    </code>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(command)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-orange-100 dark:hover:bg-orange-900/30 rounded-lg"
                >
                  <Copy className="w-4 h-4 text-gray-400 hover:text-orange-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Tips */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-purple-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl text-white shadow-lg shadow-purple-500/25">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Quick Tips
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="p-4 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl border border-purple-100/50 dark:border-purple-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white text-sm">
              ⚡ Next.js
            </h4>
            <ul className="mt-2 space-y-1 text-xs text-gray-600 dark:text-gray-400">
              <li>
                • Utiliser{" "}
                <code className="px-1 bg-purple-100 dark:bg-purple-900/30 rounded">
                  next/link
                </code>{" "}
                pour la navigation
              </li>
              <li>
                •{" "}
                <code className="px-1 bg-purple-100 dark:bg-purple-900/30 rounded">
                  next/image
                </code>{" "}
                pour les images optimisées
              </li>
              <li>• Server Components par défaut</li>
              <li>
                •{" "}
                <code className="px-1 bg-purple-100 dark:bg-purple-900/30 rounded">
                  "use client"
                </code>{" "}
                pour les composants interactifs
              </li>
            </ul>
          </div>
          <div className="p-4 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl border border-purple-100/50 dark:border-purple-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white text-sm">
              🗄️ Prisma
            </h4>
            <ul className="mt-2 space-y-1 text-xs text-gray-600 dark:text-gray-400">
              <li>
                • Toujours{" "}
                <code className="px-1 bg-purple-100 dark:bg-purple-900/30 rounded">
                  prisma generate
                </code>{" "}
                après changement
              </li>
              <li>
                • Utiliser les{" "}
                <code className="px-1 bg-purple-100 dark:bg-purple-900/30 rounded">
                  relations
                </code>{" "}
                pour les liens
              </li>
              <li>
                • Les{" "}
                <code className="px-1 bg-purple-100 dark:bg-purple-900/30 rounded">
                  index
                </code>{" "}
                pour les performances
              </li>
              <li>
                •{" "}
                <code className="px-1 bg-purple-100 dark:bg-purple-900/30 rounded">
                  prisma studio
                </code>{" "}
                pour visualiser les données
              </li>
            </ul>
          </div>
          <div className="p-4 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl border border-purple-100/50 dark:border-purple-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white text-sm">
              🐙 Git
            </h4>
            <ul className="mt-2 space-y-1 text-xs text-gray-600 dark:text-gray-400">
              <li>• Commits atomiques et descriptifs</li>
              <li>
                • Branches{" "}
                <code className="px-1 bg-purple-100 dark:bg-purple-900/30 rounded">
                  feature/
                </code>{" "}
                pour les fonctionnalités
              </li>
              <li>
                •{" "}
                <code className="px-1 bg-purple-100 dark:bg-purple-900/30 rounded">
                  main
                </code>{" "}
                = production,{" "}
                <code className="px-1 bg-purple-100 dark:bg-purple-900/30 rounded">
                  develop
                </code>{" "}
                = dev
              </li>
              <li>• Pull Request pour les reviews</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CommandPalette;
