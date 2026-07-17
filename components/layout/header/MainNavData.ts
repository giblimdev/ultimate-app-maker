//layout/header/MainNavData.ts

///type : page
/*role : Configuration des données de navigation principale */
/*fonctionnement : Définit la structure hiérarchique du menu avec icônes, permissions et visibilité */
//imports []
//exports [mainNav]
//useby [MainNav.tsx]
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.
/*
lis le dossier app er genere le json de MAin Menu

*/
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
        label: "Workspaces",
        href: "/workSpace",
        icon: Grid3x3,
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
  // 3. PROJET
  // ============================================
  {
    id: "project",
    label: "Projets",
    icon: FolderOpen,
    children: [
      // 3.1 Idéation
      {
        id: "project-home",
        label: "Tous les Projets",
        href: "/project",
        icon: Grid3x3,
        badgeColor: "bg-yellow-500",
      },
      {
        id: "project*vision",
        label: "Vision Board",
        href: "/project/vision",
        icon: Target,
        badgeColor: "bg-yellow-500",
      },
      {
        id: "project-ideation-persona",
        label: "Scrum",
        href: "/project/scrum",
        icon: Users,
        badgeColor: "bg-pink-500",
      },
      {
        id: "project-conception",
        label: "Conception",
        href: "/project/conception",
        icon: Flag,
        badgeColor: "bg-orange-500",
      },
      // 3.2 Spécifications
      {
        id: "project-spec",
        label: "Développement",
        href: "/project/dev",
        icon: FileCode,
      },
      // 3.3 Données
      {
        id: "project-data",
        label: "Données",
        href: "/project/data",
        icon: Database,
      },
      // 3.4 Architecture
      {
        id: "project-tech",
        label: "Architecture",
        href: "/file",
        icon: Cpu,
      },
      // 3.5 Design
      {
        id: "project-design",
        label: "Design",
        href: "/project/conception",
        icon: Palette,
      },
      // 3.6 Agile
      {
        id: "project-agile",
        label: "Agile",
        icon: GitBranch,
      },
      // 3.7 Livrables
      {
        id: "project-artifacts",
        label: "Livrables",
        href: "/project/conception",
        icon: Package,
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
