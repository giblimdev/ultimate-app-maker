// app/tools/page.tsx

//type : Page
/*role : Affiche les outils, leur nom, rôle, utilisation et exemple de workflow */
/*fonctionnement : Présente tous les outils disponibles avec leur description, leur flux de travail et des exemples d'utilisation */
//imports []
//exports []
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Building2,
  Sparkles,
  FolderOpen,
  User,
  Flag,
  FileCode,
  Rocket,
  GitBranch,
  Brain,
  Database,
  Code2,
  ArrowRight,
  CheckCircle,
  Settings,
  HelpCircle,
} from "lucide-react";

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/30 p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            The Tools
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Tous les outils pour vos projets
          </p>
        </div>

        {/* Workspace Assistant */}
        <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-blue-500/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl text-white shadow-lg shadow-blue-500/25">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Workspace Assistant
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Gestion des espaces de travail et des équipes
          </p>
          <div className="mt-4 p-4 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-xl border border-blue-100/50 dark:border-blue-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white text-sm">
              Flow :
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                Créer un espace de travail
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                Créer des marques
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                Créer des équipes
              </li>
            </ul>
          </div>
        </section>

        {/* GenesisBox */}
        <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-purple-500/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl text-white shadow-lg shadow-purple-500/25">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              GenesisBox
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Création et gestion de projets
          </p>
          <div className="mt-4 space-y-2">
            {[
              "Créer un projet from scratch ou à partir d'un template",
              "Remplir ou modifier le formulaire du projet",
              "Ajouter des personas utilisateurs",
              "Créer des Epics",
              "Créer des User Stories",
            ].map((text, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl border border-purple-100/50 dark:border-purple-800/30"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-medium shadow-lg shadow-purple-500/25">
                  {index + 1}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Sprint Generator */}
        <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-emerald-500/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl text-white shadow-lg shadow-emerald-500/25">
              <Rocket className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Sprint Generator
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Génération automatique de sprints
          </p>
          <div className="mt-4 p-4 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-xl border border-emerald-100/50 dark:border-emerald-800/30">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Génère des sprints à partir des User Stories et des tâches
              définies
            </p>
          </div>
        </section>

        {/* Wizard Planner */}
        <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-orange-500/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl text-white shadow-lg shadow-orange-500/25">
              <GitBranch className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Wizard Planner
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Planification et organisation des projets
          </p>
          <div className="mt-4 p-4 bg-gradient-to-br from-orange-50/50 to-amber-50/50 dark:from-orange-950/20 dark:to-amber-950/20 rounded-xl border border-orange-100/50 dark:border-orange-800/30">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Planifie et organise les projets de manière structurée
            </p>
          </div>
        </section>

        {/* Context Oracle */}
        <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-indigo-500/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl text-white shadow-lg shadow-indigo-500/25">
              <Brain className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Context Oracle
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Créateur de prompts conditionnels
          </p>
          <div className="mt-4 p-4 bg-gradient-to-br from-indigo-50/50 to-blue-50/50 dark:from-indigo-950/20 dark:to-blue-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Crée des prompts conditionnels pour l'assistant IA
            </p>
          </div>
        </section>

        {/* Data Studio */}
        <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-cyan-500/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-gradient-to-br from-cyan-500 to-sky-500 rounded-xl text-white shadow-lg shadow-cyan-500/25">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold bg-gradient-to-r from-cyan-600 to-sky-600 bg-clip-text text-transparent">
              Studio Data Modeling
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Modélisation de données
          </p>
          <div className="mt-4 p-4 bg-gradient-to-br from-cyan-50/50 to-sky-50/50 dark:from-cyan-950/20 dark:to-sky-950/20 rounded-xl border border-cyan-100/50 dark:border-cyan-800/30">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Modélise les données et les relations entre entités
            </p>
          </div>
        </section>

        {/* Aide aux développeurs */}
        <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-green-500/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl text-white shadow-lg shadow-green-500/25">
              <Code2 className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Aide aux développeurs
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-xl border border-green-100/50 dark:border-green-800/30">
              <h3 className="font-medium text-gray-900 dark:text-white">
                Up2Date
              </h3>
              <ul className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  Rappel des points de code
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  Conventions et exemples
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  Rappel architecture Next.js
                </li>
              </ul>
            </div>

            <div className="p-4 bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-xl border border-green-100/50 dark:border-green-800/30">
              <h3 className="font-medium text-gray-900 dark:text-white">
                Structure Next.js
              </h3>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg shadow-sm">
                  app/
                </span>
                <span className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-sm">
                  components/
                </span>
                <span className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg shadow-sm">
                  lib/
                </span>
                <span className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg shadow-sm">
                  utils/
                </span>
                <span className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-lg shadow-sm">
                  store/
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Definition UX • UI • DX
              </p>
            </div>
          </div>
        </section>

        {/* Workflow */}
        <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-blue-500/5">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Workflow
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="px-3.5 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-lg shadow-blue-500/25 font-medium">
              First contact
            </span>
            <ArrowRight className="w-4 h-4 text-blue-400" />
            <span className="px-3.5 py-1.5 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-full shadow-lg shadow-purple-500/25 font-medium">
              Ceat WorkSpace
            </span>
            <ArrowRight className="w-4 h-4 text-purple-400" />
            <span className="px-3.5 py-1.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full shadow-lg shadow-pink-500/25 font-medium">
              GenesisBox
            </span>
            <ArrowRight className="w-4 h-4 text-pink-400" />
            <span className="px-3.5 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full shadow-lg shadow-green-500/25 font-medium">
              Persona
            </span>
            <ArrowRight className="w-4 h-4 text-green-400" />
            <span className="px-3.5 py-1.5 bg-gradient-to-r from-yellow-500 to-amber-500 text-white rounded-full shadow-lg shadow-yellow-500/25 font-medium">
              Epic
            </span>
            <ArrowRight className="w-4 h-4 text-yellow-400" />
            <span className="px-3.5 py-1.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full shadow-lg shadow-orange-500/25 font-medium">
              UserStory
            </span>
            <ArrowRight className="w-4 h-4 text-orange-400" />
            <span className="px-3.5 py-1.5 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-full shadow-lg shadow-red-500/25 font-medium">
              Task
            </span>
            <ArrowRight className="w-4 h-4 text-red-400" />
            <span className="px-3.5 py-1.5 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-full shadow-lg shadow-indigo-500/25 font-medium">
              Sprint
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
