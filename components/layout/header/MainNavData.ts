//layout/NavData.ts

///type : page
/*role : Configuration des données de navigation principale */
/*fonctionnement : Définit la structure hiérarchique du menu avec icônes, permissions et visibilité */
//imports []
//exports [mainNav]
//useby [MainNav.tsx]
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

import {
  Home,
  LayoutDashboard,
  Building2,
  Users,
  FolderKanban,
  FolderOpen,
  FileCode,
  Database,
  Lightbulb,
  Target,
  Flag,
  ListChecks,
  CheckSquare,
  Boxes,
  Table,
  Cpu,
  Code2,
  FolderTree,
  GitBranch,
  Palette,
  Layout,
  Brush,
  Calendar,
  ClipboardList,
  Package,
  BookOpen,
  FileText,
  FileCode2,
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
} from "lucide-react";

// Interface pour un élément de navigation
export interface NavItem {
  id: string;
  label: string;
  href?: string;
  icon: any;
  children?: NavItem[];
  badgeColor?: string;
  isActive?: boolean;
  allowedRoles?: string[]; // Pour la gestion des permissions
}

// Menu principal - Navigation principale
export const mainNav: NavItem[] = [
  // ============================================
  // 1. ACCUEIL
  // ============================================
  {
    id: "home",
    label: "Accueil",
    href: "/",
    icon: Home,
  },

  // ============================================
  // 2. WORKSPACE
  // ============================================
  {
    id: "workspace",
    label: "Workspace",
    icon: Building2,
    children: [
      // PREMIER LIEN : Page d'entrée du Workspace
      {
        id: "workspace-home",
        label: "Tous les Workspaces",
        href: "/workspaces",
        icon: Grid3x3,
        badgeColor: "bg-purple-500",
      },
      {
        id: "workspace-dashboard",
        label: "Tableau de bord",
        href: "/workspace/dashboard",
        icon: LayoutDashboard,
        badgeColor: "bg-purple-500",
      },
      {
        id: "workspace-projects",
        label: "Projets",
        href: "/workspace/projects",
        icon: FolderKanban,
        badgeColor: "bg-blue-500",
      },
      {
        id: "workspace-team",
        label: "Équipe",
        href: "/team",
        icon: Users,
        badgeColor: "bg-green-500",
      },
    ],
  },
  // ============================================
  // 2bis. Team
  // ============================================

  // ============================================
  // 3. PROJET
  // ============================================
  {
    id: "project",
    label: "Projets",
    icon: FolderOpen,
    children: [
      {
        id: "project",
        label: "Projets",
        icon: Lightbulb,
        children: [
          // PREMIER LIEN : Page d'entrée de l'Idéation
          {
            id: "project-ideation-home",
            label: "DEVtools",
            href: "/dev/tools",
            icon: Grid3x3,
            badgeColor: "bg-yellow-500",
          },
          {
            id: "project-ideation-vision",
            label: "Vision Board",
            href: "/project/ideation/vision",
            icon: Target,
            badgeColor: "bg-yellow-500",
          },
          {
            id: "project-ideation-persona",
            label: "Personas",
            href: "/project/ideation/personas",
            icon: Users,
            badgeColor: "bg-pink-500",
          },
          {
            id: "project-ideation-epic",
            label: "Epics",
            href: "/project/ideation/epics",
            icon: Flag,
            badgeColor: "bg-orange-500",
          },
        ],
      },
      // 3.2 Spécifications
      {
        id: "project-spec",
        label: "Spécifications",
        icon: FileCode,
        children: [
          // PREMIER LIEN : Page d'entrée des Spécifications
          {
            id: "project-spec-home",
            label: "Toutes les Spécifications",
            href: "/project/specifications",
            icon: Grid3x3,
            badgeColor: "bg-indigo-500",
          },
          {
            id: "project-spec-features",
            label: "Features",
            href: "/project/specifications/features",
            icon: ListChecks,
            badgeColor: "bg-indigo-500",
          },
          {
            id: "project-spec-userstories",
            label: "User Stories",
            href: "/project/specifications/user-stories",
            icon: CheckSquare,
            badgeColor: "bg-teal-500",
          },
        ],
      },
      // 3.3 Données
      {
        id: "project-data",
        label: "Données",
        icon: Database,
        children: [
          // PREMIER LIEN : Page d'entrée des Données
          {
            id: "project-data-home",
            label: "Toutes les Données",
            href: "/project/data",
            icon: Grid3x3,
            badgeColor: "bg-cyan-500",
          },
          {
            id: "project-data-entities",
            label: "Entités",
            href: "/project/data/entities",
            icon: Boxes,
            badgeColor: "bg-cyan-500",
          },
          {
            id: "project-data-models",
            label: "Modèles",
            href: "/project/data/models",
            icon: Table,
            badgeColor: "bg-sky-500",
          },
        ],
      },
      // 3.4 Architecture
      {
        id: "project-tech",
        label: "Architecture",
        icon: Cpu,
        children: [
          // PREMIER LIEN : Page d'entrée de l'Architecture
          {
            id: "project-tech-home",
            label: "Toute l'Architecture",
            href: "/project/architecture",
            icon: Grid3x3,
            badgeColor: "bg-violet-500",
          },
          {
            id: "project-tech-stack",
            label: "Stack Technique",
            href: "/project/architecture/stack",
            icon: Code2,
            badgeColor: "bg-violet-500",
          },
          {
            id: "project-tech-nodes",
            label: "Structure",
            href: "/project/architecture/nodes",
            icon: FolderTree,
            badgeColor: "bg-fuchsia-500",
          },
        ],
      },
      // 3.5 Design
      {
        id: "project-design",
        label: "Design",
        icon: Palette,
        children: [
          // PREMIER LIEN : Page d'entrée du Design
          {
            id: "project-design-home",
            label: "Tout le Design",
            href: "/project/design",
            icon: Grid3x3,
            badgeColor: "bg-rose-500",
          },
          {
            id: "project-design-system",
            label: "Design System",
            href: "/project/design/system",
            icon: Brush,
            badgeColor: "bg-rose-500",
          },
          {
            id: "project-design-ui",
            label: "UI/UX",
            href: "/project/design/ui-ux",
            icon: Layout,
            badgeColor: "bg-amber-500",
          },
        ],
      },
      // 3.6 Agile
      {
        id: "project-agile",
        label: "Agile",
        icon: GitBranch,
        children: [
          // PREMIER LIEN : Page d'entrée d'Agile
          {
            id: "project-agile-home",
            label: "Tout Agile",
            href: "/project/agile",
            icon: Grid3x3,
            badgeColor: "bg-emerald-500",
          },
          {
            id: "project-agile-sprints",
            label: "Sprints",
            href: "/project/agile/sprints",
            icon: Calendar,
            badgeColor: "bg-emerald-500",
          },
          {
            id: "project-agile-tasks",
            label: "Tâches",
            href: "/project/agile/tasks",
            icon: ClipboardList,
            badgeColor: "bg-lime-500",
          },
        ],
      },
      // 3.7 Livrables
      {
        id: "project-artifacts",
        label: "Livrables",
        icon: Package,
        children: [
          // PREMIER LIEN : Page d'entrée des Livrables
          {
            id: "project-artifacts-home",
            label: "Tous les Livrables",
            href: "/project/artifacts",
            icon: Grid3x3,
            badgeColor: "bg-stone-500",
          },
          {
            id: "project-artifacts-files",
            label: "Fichiers",
            href: "/project/artifacts/files",
            icon: FileCode2,
            badgeColor: "bg-stone-500",
          },
          {
            id: "project-artifacts-docs",
            label: "Documentation",
            href: "/project/artifacts/docs",
            icon: BookOpen,
            badgeColor: "bg-neutral-500",
          },
        ],
      },
    ],
  },

  // ============================================
  // 4. OUTILS
  // ============================================
  {
    id: "tools",
    label: "Outils",
    icon: Wrench,
    children: [
      // PREMIER LIEN : Page d'entrée des Outils
      {
        id: "tools-home",
        label: "Tous les Outils",
        href: "/tools",
        icon: Grid3x3,
        badgeColor: "bg-gray-500",
      },
      {
        id: "tools-genesis",
        label: "GenesisBox",
        href: "/tools/genesis",
        icon: Sparkles,
        badgeColor: "bg-gradient-to-r from-purple-500 to-pink-500",
      },
      {
        id: "tools-sprint",
        label: "Sprint Generator",
        href: "/tools/sprint-generator",
        icon: Rocket,
        badgeColor: "bg-red-500",
      },
      {
        id: "tools-context",
        label: "ContextOracle",
        href: "/tools/context-oracle",
        icon: Brain,
        badgeColor: "bg-indigo-600",
      },
      {
        id: "tools-studio",
        label: "Data Studio",
        href: "/tools/data-studio",
        icon: Database,
        badgeColor: "bg-blue-600",
      },
      {
        id: "tools-hotspot",
        label: "Hot Spot",
        href: "/tools/hotspot",
        icon: Zap,
        badgeColor: "bg-yellow-500",
      },
    ],
  },

  // ============================================
  // 5. ADMINISTRATION
  // ============================================
  {
    id: "admin",
    label: "Administration",
    icon: Shield,
    children: [
      // PREMIER LIEN : Page d'entrée de l'Admin
      {
        id: "admin-home",
        label: "Toute l'Administration",
        href: "/admin",
        icon: Grid3x3,
        badgeColor: "bg-gray-800",
      },
      {
        id: "admin-users",
        label: "Utilisateurs",
        href: "/admin/users",
        icon: UserCog,
        badgeColor: "bg-gray-600",
      },
      {
        id: "admin-workspaces",
        label: "Workspaces",
        href: "/admin/workspaces",
        icon: Building2,
        badgeColor: "bg-gray-500",
      },
      {
        id: "admin-permissions",
        label: "Permissions",
        href: "/admin/permissions",
        icon: Lock,
        badgeColor: "bg-gray-700",
      },
    ],
  },

  // ============================================
  // 6. DOCUMENTATION
  // ============================================
  {
    id: "docs",
    label: "Documentation",
    icon: BookOpen,
    children: [
      // PREMIER LIEN : Page d'entrée de la Documentation
      {
        id: "docs-home",
        label: "Toute la Documentation",
        href: "/docs",
        icon: Grid3x3,
        badgeColor: "bg-blue-400",
      },
      {
        id: "docs-guide",
        label: "Guide",
        href: "/docs/guide",
        icon: GraduationCap,
        badgeColor: "bg-blue-400",
      },
      {
        id: "docs-api",
        label: "API",
        href: "/docs/api",
        icon: FileCode2,
        badgeColor: "bg-purple-400",
      },
    ],
  },

  // ============================================
  // 7. DEVELOPPEUR
  // ============================================
  {
    id: "dev",
    label: "Dev",
    icon: Code2,
    children: [
      // PREMIER LIEN : Page d'entrée du Dev
      {
        id: "dev-home",
        label: "Tout le Dev",
        href: "/dev",
        icon: Grid3x3,
        badgeColor: "bg-green-700",
      },
      {
        id: "dev-dashboard",
        label: "Tools",
        href: "/dev/tools",
        icon: LayoutDashboard,
        badgeColor: "bg-green-700",
      },
      {
        id: "dev-helpers",
        label: "Helpers",
        href: "/dev/helper",
        icon: CheckSquare,
        badgeColor: "bg-red-700",
      },
      {
        id: "dev-logs",
        label: "R&D",
        href: "/dev/r-d/",
        icon: FileText,
        badgeColor: "bg-yellow-700",
      },
      {
        id: "dev-tests",
        label: "Tests",
        href: "/dev/tests",
        icon: CheckSquare,
        badgeColor: "bg-red-700",
      },
    ],
  },
];
