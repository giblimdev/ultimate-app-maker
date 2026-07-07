//@/app/dev/helper/up2date.tsx

//type : component
/*role : Guide complet des bonnes pratiques, conventions et architecture Next.js pour les développeurs */
/*fonctionnement : Affiche une documentation exhaustive sur la structure du projet, les conventions de code, les définitions UX/UI/DX, les outils et les flux de travail */
//imports []
//exports [Up2Date]
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React from "react";
import {
  FolderTree,
  Layout,
  Palette,
  Code2,
  Database,
  Server,
  Layers,
  Shield,
  Users,
  FileCode,
  GitBranch,
  Rocket,
  Zap,
  CheckCircle,
  AlertCircle,
  Info,
  BookOpen,
  Terminal,
  Cpu,
  Braces,
  FolderOpen,
  FileJson,
  GitPullRequest,
  Workflow,
  Settings,
  Wrench,
  Sparkles,
  Globe,
  Lock,
  Key,
  User,
  UserPlus,
  UserCheck,
  UserCog,
  Building2,
  Store,
  Warehouse,
  Truck,
  Package,
  Box,
  Layers3,
  Grid3x3,
  PanelTop,
  PanelLeft,
  PanelRight,
  PanelBottom,
  LayoutGrid,
  LayoutList,
  Columns,
  Rows,
  Split,
  Merge,
  GitCompare,
  GitCommit,
  GitFork,
  GitMerge,
  GitPullRequestArrow,
  GitPullRequestClosed,
  GitPullRequestCreate,
} from "lucide-react";

function Up2Date() {
  return (
    <div className="p-6 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl text-white shadow-lg shadow-blue-500/25">
          <Rocket className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Up2Date - Guide du développeur
        </h1>
      </div>

      {/* 1. ARCHITECTURE NEXT.JS */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-blue-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl text-white shadow-lg shadow-blue-500/25">
            <FolderTree className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Architecture Next.js 16
          </h2>
        </div>

        <div className="space-y-6">
          {/* app/ */}
          <div className="p-4 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-xl border border-blue-100/50 dark:border-blue-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg shadow-sm">
                app/
              </div>
              <span className="text-xs text-gray-500">
                Dossier principal - App Router
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  📄 Pages & Routes
                </h4>
                <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        page.tsx
                      </code>{" "}
                      - Page principale
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        layout.tsx
                      </code>{" "}
                      - Layout partagé
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        loading.tsx
                      </code>{" "}
                      - État de chargement
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        error.tsx
                      </code>{" "}
                      - Gestion d'erreurs
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        not-found.tsx
                      </code>{" "}
                      - Page 404
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        [slug]/
                      </code>{" "}
                      - Routes dynamiques
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        (group)/
                      </code>{" "}
                      - Groupes de routes
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  🔌 API & Backend
                </h4>
                <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        api/
                      </code>{" "}
                      - Routes API
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        api/auth/[...nextauth]
                      </code>{" "}
                      - Authentification
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        api/route.ts
                      </code>{" "}
                      - Endpoint REST
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded text-[11px]">
                        actions/
                      </code>{" "}
                      - Server Actions
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* components/ */}
          <div className="p-4 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl border border-purple-100/50 dark:border-purple-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-sm">
                components/
              </div>
              <span className="text-xs text-gray-500">
                Composants réutilisables
              </span>
            </div>
            <div className="grid gap-2 md:grid-cols-3 text-xs text-gray-600 dark:text-gray-400">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  🎨 UI
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                        button/
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                        card/
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                        modal/
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                        form/
                      </code>
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  📦 Layout
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                        header/
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                        footer/
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                        sidebar/
                      </code>
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  🏢 Business
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                        project/
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                        user/
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                        auth/
                      </code>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* lib/ */}
          <div className="p-4 bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-xl border border-green-100/50 dark:border-green-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg shadow-sm">
                lib/
              </div>
              <span className="text-xs text-gray-500">
                Logique métier & utilitaires
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  ⚡ Utilitaires (utils/)
                </h4>
                <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-1.5">
                    <span className="text-green-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-green-100 dark:bg-green-900/30 rounded">
                        format.ts
                      </code>{" "}
                      - Formatage (dates, prix)
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-green-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-green-100 dark:bg-green-900/30 rounded">
                        validation.ts
                      </code>{" "}
                      - Validation de données
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-green-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-green-100 dark:bg-green-900/30 rounded">
                        encryption.ts
                      </code>{" "}
                      - Chiffrement
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-green-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-green-100 dark:bg-green-900/30 rounded">
                        string.ts
                      </code>{" "}
                      - Manipulation de chaînes
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-green-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-green-100 dark:bg-green-900/30 rounded">
                        array.ts
                      </code>{" "}
                      - Manipulation de tableaux
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  🔌 Services
                </h4>
                <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-1.5">
                    <span className="text-green-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-green-100 dark:bg-green-900/30 rounded">
                        api/
                      </code>{" "}
                      - Appels API
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-green-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-green-100 dark:bg-green-900/30 rounded">
                        db/
                      </code>{" "}
                      - Accès à la base de données
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-green-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-green-100 dark:bg-green-900/30 rounded">
                        auth/
                      </code>{" "}
                      - Authentification
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-green-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-green-100 dark:bg-green-900/30 rounded">
                        storage/
                      </code>{" "}
                      - Stockage (localStorage, cookies)
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-green-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-green-100 dark:bg-green-900/30 rounded">
                        websocket/
                      </code>{" "}
                      - Communication temps réel
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-2 p-2 bg-green-100/30 dark:bg-green-900/20 rounded-lg text-xs text-gray-600 dark:text-gray-400">
              <strong>📌 Règle :</strong> lib/ contient tout ce qui est
              réutilisable et non lié à l'UI. Les fonctions sont pures,
              testables et bien documentées.
            </div>
          </div>

          {/* hooks/ */}
          <div className="p-4 bg-gradient-to-br from-amber-50/50 to-yellow-50/50 dark:from-amber-950/20 dark:to-yellow-950/20 rounded-xl border border-amber-100/50 dark:border-amber-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg shadow-sm">
                hooks/
              </div>
              <span className="text-xs text-gray-500">Hooks personnalisés</span>
            </div>
            <div className="grid gap-2 md:grid-cols-3 text-xs text-gray-600 dark:text-gray-400">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  📊 Données
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-amber-100 dark:bg-amber-900/30 rounded">
                        useFetch
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-amber-100 dark:bg-amber-900/30 rounded">
                        useMutation
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-amber-100 dark:bg-amber-900/30 rounded">
                        useQuery
                      </code>
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  🖥️ UI
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-amber-100 dark:bg-amber-900/30 rounded">
                        useLocalStorage
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-amber-100 dark:bg-amber-900/30 rounded">
                        useMediaQuery
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-amber-100 dark:bg-amber-900/30 rounded">
                        useClickOutside
                      </code>
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  ⚡ Performance
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-amber-100 dark:bg-amber-900/30 rounded">
                        useDebounce
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-amber-100 dark:bg-amber-900/30 rounded">
                        useThrottle
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-amber-100 dark:bg-amber-900/30 rounded">
                        useMemoized
                      </code>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* store/ */}
          <div className="p-4 bg-gradient-to-br from-red-50/50 to-rose-50/50 dark:from-red-950/20 dark:to-rose-950/20 rounded-xl border border-red-100/50 dark:border-red-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-lg shadow-sm">
                store/
              </div>
              <span className="text-xs text-gray-500">
                Gestion d'état global
              </span>
            </div>
            <div className="grid gap-2 md:grid-cols-2 text-xs text-gray-600 dark:text-gray-400">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  📦 Slices
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-red-100 dark:bg-red-900/30 rounded">
                        userSlice.ts
                      </code>{" "}
                      - Utilisateur
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-red-100 dark:bg-red-900/30 rounded">
                        projectSlice.ts
                      </code>{" "}
                      - Projets
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-red-100 dark:bg-red-900/30 rounded">
                        uiSlice.ts
                      </code>{" "}
                      - UI (theme, modals)
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-red-100 dark:bg-red-900/30 rounded">
                        taskSlice.ts
                      </code>{" "}
                      - Tâches
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  🔗 Store & Actions
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-red-100 dark:bg-red-900/30 rounded">
                        store.ts
                      </code>{" "}
                      - Configuration
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-red-100 dark:bg-red-900/30 rounded">
                        selectors.ts
                      </code>{" "}
                      - Selecteurs
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-red-100 dark:bg-red-900/30 rounded">
                        actions.ts
                      </code>{" "}
                      - Actions asynchrones
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* config/ */}
          <div className="p-4 bg-gradient-to-br from-indigo-50/50 to-violet-50/50 dark:from-indigo-950/20 dark:to-violet-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-indigo-500 to-violet-500 text-white rounded-lg shadow-sm">
                config/
              </div>
              <span className="text-xs text-gray-500">
                Configuration et constantes
              </span>
            </div>
            <div className="grid gap-2 md:grid-cols-2 text-xs text-gray-600 dark:text-gray-400">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  ⚙️ Configuration
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded">
                        env.ts
                      </code>{" "}
                      - Variables d'environnement
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded">
                        constants.ts
                      </code>{" "}
                      - Constantes globales
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded">
                        paths.ts
                      </code>{" "}
                      - Chemins d'accès
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  🎨 Theming
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded">
                        theme.ts
                      </code>{" "}
                      - Configuration du thème
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded">
                        colors.ts
                      </code>{" "}
                      - Palette de couleurs
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded">
                        typography.ts
                      </code>{" "}
                      - Typographie
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* types/ */}
          <div className="p-4 bg-gradient-to-br from-sky-50/50 to-blue-50/50 dark:from-sky-950/20 dark:to-blue-950/20 rounded-xl border border-sky-100/50 dark:border-sky-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-sky-500 to-blue-500 text-white rounded-lg shadow-sm">
                types/
              </div>
              <span className="text-xs text-gray-500">
                Types TypeScript partagés
              </span>
            </div>
            <div className="grid gap-2 md:grid-cols-3 text-xs text-gray-600 dark:text-gray-400">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  📦 Entités
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-sky-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-sky-100 dark:bg-sky-900/30 rounded">
                        project.ts
                      </code>{" "}
                      - Types Projet
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-sky-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-sky-100 dark:bg-sky-900/30 rounded">
                        user.ts
                      </code>{" "}
                      - Types Utilisateur
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-sky-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-sky-100 dark:bg-sky-900/30 rounded">
                        task.ts
                      </code>{" "}
                      - Types Tâche
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  🔌 API
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-sky-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-sky-100 dark:bg-sky-900/30 rounded">
                        api.ts
                      </code>{" "}
                      - Types API
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-sky-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-sky-100 dark:bg-sky-900/30 rounded">
                        responses.ts
                      </code>{" "}
                      - Réponses API
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  🎨 UI
                </h4>
                <ul className="space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="text-sky-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-sky-100 dark:bg-sky-900/30 rounded">
                        theme.ts
                      </code>{" "}
                      - Types Thème
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-sky-400">•</span>
                    <span>
                      <code className="px-1 py-0.5 bg-sky-100 dark:bg-sky-900/30 rounded">
                        props.ts
                      </code>{" "}
                      - Props partagées
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONVENTIONS DE CODE */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-purple-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl text-white shadow-lg shadow-purple-500/25">
            <Code2 className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Conventions de Code
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl border border-purple-100/50 dark:border-purple-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              📁 Nommage des Fichiers
            </h4>
            <ul className="space-y-1.5 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <div>
                  <span className="font-medium">Components:</span>
                  <code className="ml-1.5 px-1.5 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded text-xs">
                    PascalCase.tsx
                  </code>
                  <span className="block text-xs text-gray-400 ml-4">
                    Ex: <code>ProjectCard.tsx</code>,{" "}
                    <code>UserProfile.tsx</code>
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <div>
                  <span className="font-medium">Hooks:</span>
                  <code className="ml-1.5 px-1.5 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded text-xs">
                    useCamelCase.ts
                  </code>
                  <span className="block text-xs text-gray-400 ml-4">
                    Ex: <code>useFetch.ts</code>,{" "}
                    <code>useLocalStorage.ts</code>
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <div>
                  <span className="font-medium">Utils:</span>
                  <code className="ml-1.5 px-1.5 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded text-xs">
                    camelCase.ts
                  </code>
                  <span className="block text-xs text-gray-400 ml-4">
                    Ex: <code>formatDate.ts</code>,{" "}
                    <code>validateEmail.ts</code>
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <div>
                  <span className="font-medium">Pages:</span>
                  <code className="ml-1.5 px-1.5 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded text-xs">
                    kebab-case/page.tsx
                  </code>
                  <span className="block text-xs text-gray-400 ml-4">
                    Ex: <code>user-profile/page.tsx</code>,{" "}
                    <code>project-settings/page.tsx</code>
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <div>
                  <span className="font-medium">Types:</span>
                  <code className="ml-1.5 px-1.5 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded text-xs">
                    PascalCase.ts
                  </code>
                  <span className="block text-xs text-gray-400 ml-4">
                    Ex: <code>ProjectTypes.ts</code>, <code>UserTypes.ts</code>
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl border border-purple-100/50 dark:border-purple-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              📝 Conventions d'Écriture
            </h4>
            <ul className="space-y-1.5 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <div>
                  <span className="font-medium">Components:</span>
                  <div className="text-xs text-gray-400 ml-4">
                    "use client" en haut, props typées avec interface, export
                    default
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <div>
                  <span className="font-medium">Hooks:</span>
                  <div className="text-xs text-gray-400 ml-4">
                    Préfixe "use", retourne un objet ou un tableau, bien typé
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <div>
                  <span className="font-medium">Types:</span>
                  <div className="text-xs text-gray-400 ml-4">
                    Interfaces pour les props, types pour les unions, enums pour
                    les constantes
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <div>
                  <span className="font-medium">Commentaires:</span>
                  <div className="text-xs text-gray-400 ml-4">
                    JSDoc pour les fonctions complexes, explications pour la
                    logique métier
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <div>
                  <span className="font-medium">Imports:</span>
                  <div className="text-xs text-gray-400 ml-4">
                    Grouper les imports : React → librairies → composants
                    internes → styles
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl border border-purple-100/50 dark:border-purple-800/30 md:col-span-2">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              🔧 Outils & Configuration
            </h4>
            <div className="grid gap-3 md:grid-cols-3 text-sm text-gray-600 dark:text-gray-300">
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <span className="font-medium text-purple-600 dark:text-purple-400">
                  ESLint:
                </span>
                <ul className="mt-1 space-y-0.5 text-xs text-gray-500 dark:text-gray-400">
                  <li>• Règles de style</li>
                  <li>• Bonnes pratiques</li>
                  <li>• Dépendances circulaires</li>
                </ul>
              </div>
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <span className="font-medium text-purple-600 dark:text-purple-400">
                  Prettier:
                </span>
                <ul className="mt-1 space-y-0.5 text-xs text-gray-500 dark:text-gray-400">
                  <li>• Formatage automatique</li>
                  <li>• Indentation 2 espaces</li>
                  <li>• Single quotes</li>
                </ul>
              </div>
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <span className="font-medium text-purple-600 dark:text-purple-400">
                  TypeScript:
                </span>
                <ul className="mt-1 space-y-0.5 text-xs text-gray-500 dark:text-gray-400">
                  <li>• Strict mode</li>
                  <li>• No implicit any</li>
                  <li>• Path aliases (@/*)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. UX / UI / DX */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-rose-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl text-white shadow-lg shadow-rose-500/25">
            <Palette className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            UX / UI / DX - Définitions
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-xl border border-blue-100/50 dark:border-blue-800/30">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg text-white">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                UX
              </h3>
              <span className="text-xs text-gray-400">User Experience</span>
            </div>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" />
                <span>Expérience utilisateur globale</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" />
                <span>Parcours, navigation, émotions</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" />
                <span>Tests utilisateurs, feedback</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" />
                <span>Accessibilité (a11y)</span>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl border border-purple-100/50 dark:border-purple-800/30">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg text-white">
                <Layout className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                UI
              </h3>
              <span className="text-xs text-gray-400">User Interface</span>
            </div>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-purple-500 mt-0.5 flex-shrink-0" />
                <span>Interface visuelle (design)</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-purple-500 mt-0.5 flex-shrink-0" />
                <span>Couleurs, typographie, espacement</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-purple-500 mt-0.5 flex-shrink-0" />
                <span>Composants, interactions, micro-animations</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-purple-500 mt-0.5 flex-shrink-0" />
                <span>Consistance visuelle</span>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-xl border border-green-100/50 dark:border-green-800/30">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg text-white">
                <Code2 className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                DX
              </h3>
              <span className="text-xs text-gray-400">
                Developer Experience
              </span>
            </div>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Expérience du développeur</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Outils, CLI, documentation</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Conventions, linters, scripts</span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Onboarding et productivité</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. WORKFLOW */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-orange-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl text-white shadow-lg shadow-orange-500/25">
            <Workflow className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
            Workflow de Développement
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-gradient-to-br from-orange-50/50 to-amber-50/50 dark:from-orange-950/20 dark:to-amber-950/20 rounded-xl border border-orange-100/50 dark:border-orange-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              🔄 Git Flow
            </h4>
            <ul className="space-y-1.5 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">main</span>
                  <span className="text-xs text-gray-400 ml-2">Production</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">develop</span>
                  <span className="text-xs text-gray-400 ml-2">
                    Développement
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">feature/*</span>
                  <span className="text-xs text-gray-400 ml-2">
                    Nouvelles fonctionnalités
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">fix/*</span>
                  <span className="text-xs text-gray-400 ml-2">
                    Corrections de bugs
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">release/*</span>
                  <span className="text-xs text-gray-400 ml-2">
                    Préparation de release
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-gradient-to-br from-orange-50/50 to-amber-50/50 dark:from-orange-950/20 dark:to-amber-950/20 rounded-xl border border-orange-100/50 dark:border-orange-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              📝 Commit Convention
            </h4>
            <ul className="space-y-1.5 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">feat:</span>
                  <span className="text-xs text-gray-400 ml-2">
                    Nouvelle fonctionnalité
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">fix:</span>
                  <span className="text-xs text-gray-400 ml-2">
                    Correction de bug
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">docs:</span>
                  <span className="text-xs text-gray-400 ml-2">
                    Documentation
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">style:</span>
                  <span className="text-xs text-gray-400 ml-2">
                    Formatage, style
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">refactor:</span>
                  <span className="text-xs text-gray-400 ml-2">
                    Refactoring
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">test:</span>
                  <span className="text-xs text-gray-400 ml-2">Tests</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <div>
                  <span className="font-medium">chore:</span>
                  <span className="text-xs text-gray-400 ml-2">
                    Configuration, dépendances
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-gradient-to-br from-orange-50/50 to-amber-50/50 dark:from-orange-950/20 dark:to-amber-950/20 rounded-xl border border-orange-100/50 dark:border-orange-800/30 md:col-span-2">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              🚀 CI/CD Pipeline
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-full">
                Push
              </span>
              <span className="text-gray-400">→</span>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
                Build
              </span>
              <span className="text-gray-400">→</span>
              <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
                Test
              </span>
              <span className="text-gray-400">→</span>
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full">
                Lint
              </span>
              <span className="text-gray-400">→</span>
              <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full">
                Deploy (Staging)
              </span>
              <span className="text-gray-400">→</span>
              <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full">
                Deploy (Prod)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRISMA SCHEMA - NOTIONS ESSENTIELLES */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-indigo-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl text-white shadow-lg shadow-indigo-500/25">
            <Database className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
            Prisma Schema - Notions Essentielles
          </h2>
        </div>

        <div className="space-y-6">
          {/* 6.1 Attributs de base */}
          <div className="p-4 bg-gradient-to-br from-indigo-50/50 to-blue-50/50 dark:from-indigo-950/20 dark:to-blue-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">
              🔷 Attributs de base
            </h4>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    @id
                  </code>
                  <span className="text-xs text-gray-400">Clé primaire</span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  id String @id @default(cuid())
                </code>
              </div>
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    @default()
                  </code>
                  <span className="text-xs text-gray-400">
                    Valeur par défaut
                  </span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  status String @default("ACTIVE")
                </code>
              </div>
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    @unique
                  </code>
                  <span className="text-xs text-gray-400">Valeur unique</span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  email String @unique
                </code>
              </div>
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    @db.Text
                  </code>
                  <span className="text-xs text-gray-400">Texte long</span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  content String @db.Text
                </code>
              </div>
            </div>
          </div>

          {/* 6.2 Attributs de date */}
          <div className="p-4 bg-gradient-to-br from-indigo-50/50 to-blue-50/50 dark:from-indigo-950/20 dark:to-blue-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">
              🔷 Attributs de date
            </h4>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    @default(now())
                  </code>
                  <span className="text-xs text-gray-400">Date actuelle</span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  createdAt DateTime @default(now())
                </code>
              </div>
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    @updatedAt
                  </code>
                  <span className="text-xs text-gray-400">
                    Mise à jour auto
                  </span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  updatedAt DateTime @updatedAt
                </code>
              </div>
            </div>
          </div>

          {/* 6.3 Relations */}
          <div className="p-4 bg-gradient-to-br from-indigo-50/50 to-blue-50/50 dark:from-indigo-950/20 dark:to-blue-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">
              🔷 Relations
            </h4>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    @relation
                  </code>
                  <span className="text-xs text-gray-400">Lien 1:N</span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  workspace Workspace @relation(fields: [workspaceId],
                  references: [id])
                </code>
              </div>
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    onDelete: Cascade
                  </code>
                  <span className="text-xs text-gray-400">
                    Suppression en cascade
                  </span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  @relation(..., onDelete: Cascade)
                </code>
              </div>
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    onDelete: SetNull
                  </code>
                  <span className="text-xs text-gray-400">Mettre à NULL</span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  @relation(..., onDelete: SetNull)
                </code>
              </div>
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    @@unique()
                  </code>
                  <span className="text-xs text-gray-400">
                    Unicité composée
                  </span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  @@unique([workspaceId, userId])
                </code>
              </div>
            </div>
          </div>

          {/* 6.4 Index */}
          <div className="p-4 bg-gradient-to-br from-indigo-50/50 to-blue-50/50 dark:from-indigo-950/20 dark:to-blue-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">
              🔷 Index
            </h4>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    @@index()
                  </code>
                  <span className="text-xs text-gray-400">Créer un index</span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  @@index([email])
                </code>
              </div>
              <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
                    @@map()
                  </code>
                  <span className="text-xs text-gray-400">Nom de table</span>
                </div>
                <code className="text-xs font-mono text-gray-600 dark:text-gray-400 block mt-1">
                  @@map("users")
                </code>
              </div>
            </div>
          </div>

          {/* 6.5 Exemple complet */}
          <div className="p-4 bg-gradient-to-br from-indigo-50/50 to-blue-50/50 dark:from-indigo-950/20 dark:to-blue-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">
              📋 Exemple complet de modèle
            </h4>
            <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-4 overflow-x-auto">
              <pre className="text-xs font-mono text-gray-300 whitespace-pre-wrap">
                {`model User {
  id          String   @id @default(cuid())
  email       String   @unique
  name        String?
  role        String   @default("USER")
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  // Relations
  workspaceId String
  workspace   Workspace @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  
  // Index
  @@index([email])
  @@map("users")
}`}
              </pre>
            </div>
          </div>

          {/* 6.6 Récapitulatif rapide */}
          <div className="p-4 bg-gradient-to-br from-indigo-50/50 to-blue-50/50 dark:from-indigo-950/20 dark:to-blue-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">
              📌 Récapitulatif rapide
            </h4>
            <div className="grid gap-2 md:grid-cols-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <div>
                  <span className="font-medium">Clé primaire :</span>
                  <code className="ml-1 px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded text-xs">
                    @id @default(cuid())
                  </code>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <div>
                  <span className="font-medium">Champ unique :</span>
                  <code className="ml-1 px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded text-xs">
                    @unique
                  </code>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <div>
                  <span className="font-medium">Date création :</span>
                  <code className="ml-1 px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded text-xs">
                    @default(now())
                  </code>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <div>
                  <span className="font-medium">Date mise à jour :</span>
                  <code className="ml-1 px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded text-xs">
                    @updatedAt
                  </code>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <div>
                  <span className="font-medium">Texte long :</span>
                  <code className="ml-1 px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded text-xs">
                    @db.Text
                  </code>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <div>
                  <span className="font-medium">Relation 1:N :</span>
                  <code className="ml-1 px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded text-xs">
                    @relation
                  </code>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <div>
                  <span className="font-medium">Suppression cascade :</span>
                  <code className="ml-1 px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded text-xs">
                    onDelete: Cascade
                  </code>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <div>
                  <span className="font-medium">Unicité composée :</span>
                  <code className="ml-1 px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 rounded text-xs">
                    @@unique([a, b])
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Up2Date;
