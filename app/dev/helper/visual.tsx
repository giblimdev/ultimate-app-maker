//@/app/dev/helper/visual.tsx

//type : component
/*role : Affiche les éléments visuels : icônes Lucide, Emoji, polices, charte graphique */
/*fonctionnement : Présente une palette complète des ressources visuelles disponibles pour les développeurs */
//imports [lucide-react]
//exports [CommandPalette]
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React from "react";
import {
  // Navigation
  Home,
  LayoutDashboard,
  Building2,
  Users,
  FolderKanban,
  FolderOpen,
  FileCode,
  Database,
  GitBranch,
  Palette,
  Layout,
  Calendar,
  ClipboardList,
  Package,
  BookOpen,
  FileText,
  Wrench,
  Rocket,
  Brain,
  Zap,
  Sparkles,
  Shield,
  UserCog,
  Lock,
  Key,
  Globe,
  GraduationCap,
  Settings,
  HelpCircle,
  BarChart3,
  Activity,
  TrendingUp,
  Award,
  Trophy,
  Clock,
  Timer,
  Kanban,
  GitPullRequest,
  FileCheck,
  FileSearch,
  FilePlus,
  FolderPlus,
  Users2,
  UserPlus,
  UserCheck,
  Store,
  Warehouse,
  Truck,
  Star,
  Bell,
  MessageSquare,
  Grid3x3,
  // Actions
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  X,
  Check,
  Search,
  Filter,
  Edit,
  Trash2,
  Copy,
  Download,
  Upload,
  Save,
  Share,
  Link,
  ExternalLink,
  // Status
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Info,
  XCircle,
  HelpCircle as HelpCircleIcon,
  Loader2,
  RefreshCw,
  // UI
  Menu,
  Moon,
  Sun,
  Monitor,
  Laptop,
  Smartphone,
  Tablet,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  // Files
  File,
  FileImage,
  FileVideo,
  FileAudio,
  FileJson,
  FileType,
  FileSpreadsheet,
  FileCode2,
  FileBadge,
  FileClock,
  FileDiff,
  FileDigit,
  FileDown,
  FileHeart,
  FileInput,
  FileKey,
  FileLock,
  FileMinus,
  FileOutput,
  FilePen,
  FileQuestion,
  FileScan,
  FileStack,
  FileSymlink,
  FileTerminal,
  FileUp,
  FileUser,
  FileWarning,
} from "lucide-react";

function CommandPalette() {
  const emojis = [
    { emoji: "📁", name: "Dossier" },
    { emoji: "📄", name: "Fichier" },
    { emoji: "📊", name: "Graphique" },
    { emoji: "📈", name: "Tendance" },
    { emoji: "📉", name: "Baisse" },
    { emoji: "📋", name: "Liste" },
    { emoji: "📝", name: "Écrire" },
    { emoji: "📌", name: "Épingler" },
    { emoji: "🔍", name: "Rechercher" },
    { emoji: "🔎", name: "Zoom" },
    { emoji: "⭐", name: "Étoile" },
    { emoji: "🌟", name: "Brillant" },
    { emoji: "🔥", name: "Feu" },
    { emoji: "💡", name: "Idée" },
    { emoji: "🚀", name: "Rocket" },
    { emoji: "🎨", name: "Design" },
    { emoji: "📱", name: "Mobile" },
    { emoji: "💻", name: "Ordinateur" },
    { emoji: "🖥️", name: "Bureau" },
    { emoji: "⌨️", name: "Clavier" },
    { emoji: "🖱️", name: "Souris" },
    { emoji: "📦", name: "Package" },
    { emoji: "🔧", name: "Outil" },
    { emoji: "⚡", name: "Éclair" },
    { emoji: "💎", name: "Diamant" },
    { emoji: "🎯", name: "Cible" },
    { emoji: "🏆", name: "Trophée" },
    { emoji: "🥇", name: "Or" },
    { emoji: "🥈", name: "Argent" },
    { emoji: "🥉", name: "Bronze" },
  ];

  const lucideIcons = [
    { icon: Home, name: "Home" },
    { icon: LayoutDashboard, name: "Dashboard" },
    { icon: Building2, name: "Building" },
    { icon: Users, name: "Users" },
    { icon: FolderKanban, name: "Projects" },
    { icon: Database, name: "Database" },
    { icon: GitBranch, name: "Git Branch" },
    { icon: Palette, name: "Palette" },
    { icon: Rocket, name: "Rocket" },
    { icon: Brain, name: "Brain" },
    { icon: Zap, name: "Zap" },
    { icon: Sparkles, name: "Sparkles" },
    { icon: Shield, name: "Shield" },
    { icon: Settings, name: "Settings" },
    { icon: HelpCircle, name: "Help" },
    { icon: BarChart3, name: "Bar Chart" },
    { icon: Activity, name: "Activity" },
    { icon: TrendingUp, name: "Trending" },
    { icon: Award, name: "Award" },
    { icon: Trophy, name: "Trophy" },
    { icon: Clock, name: "Clock" },
    { icon: Calendar, name: "Calendar" },
    { icon: Package, name: "Package" },
    { icon: BookOpen, name: "Book" },
    { icon: FileText, name: "File" },
    { icon: Wrench, name: "Wrench" },
  ];

  return (
    <div className="p-6 space-y-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl text-white shadow-lg shadow-indigo-500/25">
          <Palette className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Command Palette - Ressources Visuelles
        </h1>
      </div>

      {/* Icônes Lucide */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-indigo-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl text-white shadow-lg shadow-indigo-500/25">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
            Icônes Lucide
          </h2>
          <span className="text-xs text-gray-400 ml-2">
            {lucideIcons.length} icônes
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
          {lucideIcons.map(({ icon: Icon, name }) => (
            <div
              key={name}
              className="flex flex-col items-center gap-1 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group cursor-pointer"
            >
              <Icon className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-indigo-500 transition-colors" />
              <span className="text-[10px] text-gray-500 dark:text-gray-400 text-center leading-tight">
                {name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Émojis */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-purple-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl text-white shadow-lg shadow-purple-500/25">
            <Globe className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Émojis
          </h2>
          <span className="text-xs text-gray-400 ml-2">
            {emojis.length} émojis
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
          {emojis.map(({ emoji, name }) => (
            <div
              key={name}
              className="flex flex-col items-center gap-1 p-2 bg-gray-50 dark:bg-gray-800/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group cursor-pointer"
            >
              <span className="text-2xl">{emoji}</span>
              <span className="text-[10px] text-gray-500 dark:text-gray-400 text-center leading-tight">
                {name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Polices */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-rose-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl text-white shadow-lg shadow-rose-500/25">
            <FileText className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            Polices de Caractères
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-gradient-to-br from-rose-50/50 to-pink-50/50 dark:from-rose-950/20 dark:to-pink-950/20 rounded-xl border border-rose-100/50 dark:border-rose-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              Inter
            </h4>
            <div className="space-y-1">
              <p className="font-thin text-gray-700 dark:text-gray-300">
                Thin - Le renard brun saute par-dessus le chien paresseux.
              </p>
              <p className="font-light text-gray-700 dark:text-gray-300">
                Light - Le renard brun saute par-dessus le chien paresseux.
              </p>
              <p className="font-normal text-gray-700 dark:text-gray-300">
                Regular - Le renard brun saute par-dessus le chien paresseux.
              </p>
              <p className="font-medium text-gray-700 dark:text-gray-300">
                Medium - Le renard brun saute par-dessus le chien paresseux.
              </p>
              <p className="font-semibold text-gray-700 dark:text-gray-300">
                Semibold - Le renard brun saute par-dessus le chien paresseux.
              </p>
              <p className="font-bold text-gray-700 dark:text-gray-300">
                Bold - Le renard brun saute par-dessus le chien paresseux.
              </p>
            </div>
          </div>
          <div className="p-4 bg-gradient-to-br from-rose-50/50 to-pink-50/50 dark:from-rose-950/20 dark:to-pink-950/20 rounded-xl border border-rose-100/50 dark:border-rose-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              Monospace (Code)
            </h4>
            <div className="space-y-1 font-mono text-sm">
              <p className="text-gray-700 dark:text-gray-300">
                const App = () = {"{"} return &lt;div&gt;Hello&lt;/div&gt; {"}"}
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                function useFetch(url: string) {"{"} ... {"}"}
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                npm install next react react-dom
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                git commit -m "feat: add new feature"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Charte Graphique */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl shadow-emerald-500/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl text-white shadow-lg shadow-emerald-500/25">
            <Layout className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Charte Graphique
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Couleurs */}
          <div className="p-4 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-xl border border-emerald-100/50 dark:border-emerald-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              🎨 Palette de Couleurs
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500 shadow-md"></div>
                <div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    Blue
                  </span>
                  <span className="block text-[10px] text-gray-400">
                    #3B82F6
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500 shadow-md"></div>
                <div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    Purple
                  </span>
                  <span className="block text-[10px] text-gray-400">
                    #8B5CF6
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-pink-500 shadow-md"></div>
                <div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    Pink
                  </span>
                  <span className="block text-[10px] text-gray-400">
                    #EC4899
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-500 shadow-md"></div>
                <div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    Indigo
                  </span>
                  <span className="block text-[10px] text-gray-400">
                    #6366F1
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-500 shadow-md"></div>
                <div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    Teal
                  </span>
                  <span className="block text-[10px] text-gray-400">
                    #14B8A6
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-rose-500 shadow-md"></div>
                <div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    Rose
                  </span>
                  <span className="block text-[10px] text-gray-400">
                    #F43F5E
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500 shadow-md"></div>
                <div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    Amber
                  </span>
                  <span className="block text-[10px] text-gray-400">
                    #F59E0B
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500 shadow-md"></div>
                <div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    Cyan
                  </span>
                  <span className="block text-[10px] text-gray-400">
                    #06B6D4
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Gradients */}
          <div className="p-4 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-xl border border-emerald-100/50 dark:border-emerald-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              🌈 Gradients
            </h4>
            <div className="space-y-2">
              <div className="h-10 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 shadow-md flex items-center px-3 text-white text-xs font-medium">
                from-blue-500 to-purple-500
              </div>
              <div className="h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 shadow-md flex items-center px-3 text-white text-xs font-medium">
                from-purple-500 to-pink-500
              </div>
              <div className="h-10 rounded-lg bg-gradient-to-r from-rose-500 to-orange-500 shadow-md flex items-center px-3 text-white text-xs font-medium">
                from-rose-500 to-orange-500
              </div>
              <div className="h-10 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 shadow-md flex items-center px-3 text-white text-xs font-medium">
                from-teal-500 to-cyan-500
              </div>
              <div className="h-10 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 shadow-md flex items-center px-3 text-white text-xs font-medium">
                from-indigo-500 to-purple-500
              </div>
            </div>
          </div>

          {/* Typographie */}
          <div className="p-4 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-xl border border-emerald-100/50 dark:border-emerald-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              📝 Tailles de Texte
            </h4>
            <div className="space-y-1">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                text-xs (12px) - Texte très petit
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                text-sm (14px) - Texte petit
              </p>
              <p className="text-base text-gray-600 dark:text-gray-400">
                text-base (16px) - Texte normal
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                text-lg (18px) - Texte grand
              </p>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                text-xl (20px) - Texte très grand
              </p>
              <p className="text-2xl text-gray-600 dark:text-gray-400">
                text-2xl (24px) - Titre
              </p>
              <p className="text-3xl text-gray-600 dark:text-gray-400">
                text-3xl (30px) - Grand titre
              </p>
            </div>
          </div>

          {/* Composants UI */}
          <div className="p-4 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-xl border border-emerald-100/50 dark:border-emerald-800/30">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              🧩 Composants UI
            </h4>
            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors shadow-md">
                Button
              </button>
              <button className="px-4 py-2 bg-purple-500 text-white text-sm rounded-lg hover:bg-purple-600 transition-colors shadow-md">
                Button
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-rose-500 to-orange-500 text-white text-sm rounded-lg hover:shadow-lg transition-all shadow-md">
                Gradient
              </button>
              <div className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-300">
                Input
              </div>
              <div className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                Card
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs rounded-full">
                Badge
              </span>
              <span className="px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-xs rounded-full">
                Badge
              </span>
            </div>
          </div>

          {/* Ombres */}
          <div className="p-4 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-xl border border-emerald-100/50 dark:border-emerald-800/30 md:col-span-2">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              💫 Ombres (Shadows)
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm text-center text-xs text-gray-600 dark:text-gray-400">
                shadow-sm
              </div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow text-center text-xs text-gray-600 dark:text-gray-400">
                shadow
              </div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center text-xs text-gray-600 dark:text-gray-400">
                shadow-md
              </div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center text-xs text-gray-600 dark:text-gray-400">
                shadow-lg
              </div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-xl text-center text-xs text-gray-600 dark:text-gray-400">
                shadow-xl
              </div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-2xl text-center text-xs text-gray-600 dark:text-gray-400">
                shadow-2xl
              </div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-blue-500/25 shadow-lg text-center text-xs text-blue-600 dark:text-blue-400">
                shadow-blue
              </div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-purple-500/25 shadow-lg text-center text-xs text-purple-600 dark:text-purple-400">
                shadow-purple
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CommandPalette;
