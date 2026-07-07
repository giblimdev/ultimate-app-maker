//@/app/Sampleworkspace/page.tsx

//type : page
/*role : Page d'entrée de la gestion des workspaces */
/*fonctionnement : Affiche la description du module Workspace */
//imports []
//exports [page]
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React from "react";
import {
  Building2,
  Users,
  FolderKanban,
  Plus,
  ArrowRight,
  Sparkles,
  LayoutDashboard,
  Settings,
  UserPlus,
  Search,
  Filter,
  Grid3x3,
  List,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Rocket,
  Zap,
  Shield,
  Globe,
  Award,
} from "lucide-react";

export default function WorkspacePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900 p-6">
      {/* Sphères d'arrière-plan animées - Style Glassmorphism */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500 rounded-full filter blur-3xl opacity-20 animate-pulse-soft"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-500 rounded-full filter blur-3xl opacity-20 animate-pulse-soft"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header avec animation */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl text-white shadow-lg shadow-orange-500/25 animate-pulse-soft">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Workspace
              </h1>
              <p className="text-sm text-gray-400">
                Gérez vos espaces de travail et vos équipes
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 hover:scale-105 border-0 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Nouveau workspace
            </button>
            <button className="p-2.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <Settings className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Stats rapides */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">3</div>
                <div className="text-xs text-gray-400">Workspaces actifs</div>
              </div>
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Building2 className="w-4 h-4 text-blue-400" />
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">12</div>
                <div className="text-xs text-gray-400">Membres total</div>
              </div>
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Users className="w-4 h-4 text-purple-400" />
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">8</div>
                <div className="text-xs text-gray-400">Projets</div>
              </div>
              <div className="p-2 bg-green-500/20 rounded-lg">
                <FolderKanban className="w-4 h-4 text-green-400" />
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">24</div>
                <div className="text-xs text-gray-400">Tâches en cours</div>
              </div>
              <div className="p-2 bg-orange-500/20 rounded-lg">
                <Clock className="w-4 h-4 text-orange-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Section principale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Carte de bienvenue */}
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 space-y-4 hover:border-orange-500/30 transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl text-white shadow-lg shadow-orange-500/25">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Bienvenue dans votre Workspace
                </h2>
                <p className="text-gray-400 text-sm">
                  Gérez vos projets, vos équipes et votre organisation depuis un
                  seul endroit.
                </p>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-xl border border-orange-500/20">
              <p className="font-medium text-orange-400 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Notes de conception
              </p>
              <ul className="mt-2 space-y-2 text-sm">
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-orange-400 mt-1">•</span>
                  <span>Un utilisateur peut avoir plusieurs workspaces</span>
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-orange-400 mt-1">•</span>
                  <span>
                    La création d&apos;un workspace crée automatiquement
                    l&apos;équipe avec le user comme Owner
                  </span>
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-orange-400 mt-1">•</span>
                  <span>
                    Créer les templates de projet - à développer ultérieurement
                  </span>
                </li>
              </ul>
            </div>

            {/* Derniers workspaces */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-300">
                  Vos workspaces récents
                </h3>
                <button className="text-xs text-orange-400 hover:text-orange-300 flex items-center gap-1 transition-colors">
                  Voir tout
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
                      A
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm group-hover:text-orange-400 transition-colors">
                        Acme Corporation
                      </div>
                      <div className="text-xs text-gray-400 flex items-center gap-2">
                        <Users className="w-3 h-3" />
                        12 membres
                        <span className="w-1 h-1 rounded-full bg-gray-600" />
                        <FolderKanban className="w-3 h-3" />5 projets
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                      Actif
                    </span>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-orange-400 transition-colors" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                      S
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm group-hover:text-orange-400 transition-colors">
                        Startup Lab
                      </div>
                      <div className="text-xs text-gray-400 flex items-center gap-2">
                        <Users className="w-3 h-3" />
                        8 membres
                        <span className="w-1 h-1 rounded-full bg-gray-600" />
                        <FolderKanban className="w-3 h-3" />3 projets
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
                      En attente
                    </span>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-orange-400 transition-colors" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Actions rapides */}
          <div className="space-y-4">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:border-orange-500/30 transition-all duration-300">
              <h3 className="text-sm font-medium text-gray-300 mb-4">
                Actions rapides
              </h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-3 bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-xl hover:from-blue-500/20 hover:to-blue-600/20 transition-colors border border-blue-500/20 group">
                  <div className="p-2 bg-blue-500 rounded-lg text-white group-hover:scale-110 transition-transform">
                    <Plus className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">
                      Créer un projet
                    </div>
                    <div className="text-xs text-gray-400">
                      Démarrer un nouveau projet
                    </div>
                  </div>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-xl hover:from-purple-500/20 hover:to-purple-600/20 transition-colors border border-purple-500/20 group">
                  <div className="p-2 bg-purple-500 rounded-lg text-white group-hover:scale-110 transition-transform">
                    <UserPlus className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-white group-hover:text-purple-400 transition-colors">
                      Inviter des membres
                    </div>
                    <div className="text-xs text-gray-400">
                      Ajouter des collaborateurs
                    </div>
                  </div>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-xl hover:from-green-500/20 hover:to-green-600/20 transition-colors border border-green-500/20 group">
                  <div className="p-2 bg-green-500 rounded-lg text-white group-hover:scale-110 transition-transform">
                    <LayoutDashboard className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-white group-hover:text-green-400 transition-colors">
                      Vue d&apos;ensemble
                    </div>
                    <div className="text-xs text-gray-400">
                      Accéder au tableau de bord
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500/10 to-amber-500/10 backdrop-blur-sm rounded-2xl border border-orange-500/20 p-6">
              <div className="flex items-center gap-3 mb-3">
                <Rocket className="w-5 h-5 text-orange-400" />
                <h3 className="text-sm font-medium text-white">💡 Astuce</h3>
              </div>
              <p className="text-sm text-gray-400">
                Créez votre premier workspace pour commencer à organiser vos
                projets et vos équipes.
              </p>
              <button className="mt-3 text-sm text-orange-400 hover:text-orange-300 font-medium flex items-center gap-1 transition-colors">
                En savoir plus
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Badge de statut */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-4 flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <CheckCircle className="w-4 h-4 text-green-400" />
              </div>
              <div>
                <div className="text-sm text-white">Tout est synchronisé</div>
                <div className="text-xs text-gray-400">
                  Dernière mise à jour il y a 2 min
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Styles pour les animations */}
      <style jsx>{`
        @keyframes pulse-soft {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.5;
          }
        }
        .animate-pulse-soft {
          animation: pulse-soft 6s ease-in-out infinite;
        }

        /* === SCROLLBAR PERSONNALISÉE === */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #f97316, #f59e0b);
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #fb923c, #fbbf24);
          box-shadow: 0 0 20px rgba(251, 146, 60, 0.3);
        }

        /* Pour Firefox */
        * {
          scrollbar-width: thin;
          scrollbar-color: #f97316 rgba(255, 255, 255, 0.05);
        }
      `}</style>
    </div>
  );
}
