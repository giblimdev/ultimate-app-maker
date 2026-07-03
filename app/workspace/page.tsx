//@/app/workspace/page.tsx

//type : page
/*role : Page d'entrée de la gestion des workspaces */
/*fonctionnement : Affiche la description du module Workspace */
//imports []
//exports [page]
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React from "react";
import { Building2, Users, FolderKanban, Plus, ArrowRight } from "lucide-react";

export default function WorkspacePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Building2 className="w-8 h-8 text-orange-500" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Workspace
          </h1>
        </div>

        {/* Description */}
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Gestion des espaces de travail
          </h2>

          <div className="space-y-3 text-gray-600 dark:text-gray-300">
            <p>
              Un workspace est un espace de travail qui regroupe des projets et
              des équipes.
            </p>

            <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-100 dark:border-orange-800/30 space-y-2">
              <p className="font-medium text-orange-700 dark:text-orange-400">
                📌 Notes de conception :
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>Un utilisateur peut avoir plusieurs workspaces</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>
                    La création d&apos;un workspace crée automatiquement
                    l&apos;équipe avec le user comme Owner
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>
                    Créer les templates de projet - à développer ultérieurement
                  </span>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center">
                <Users className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <div className="text-sm font-medium">Équipes</div>
                <div className="text-xs text-gray-400">Gestion des membres</div>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center">
                <FolderKanban className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <div className="text-sm font-medium">Projets</div>
                <div className="text-xs text-gray-400">
                  Organisation des projets
                </div>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center">
                <Plus className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <div className="text-sm font-medium">Création</div>
                <div className="text-xs text-gray-400">Nouveaux workspaces</div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex gap-3">
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Créer un workspace
          </button>
          <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-2">
            Voir les workspaces
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
