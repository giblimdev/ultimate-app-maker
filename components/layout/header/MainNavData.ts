//@/copmponents/layout/header/MainNavData.ts
export type Role = "public" | "user" | "client" | "pro" | "dev" | "admin";

export type NavItem = {
  id: string;
  label: string;
  href?: string | null;
  order: number;
  parentId?: string | null;
  allowedRoles: Role[];
  isVisible: boolean;
  children: NavItem[];
};

export const NAV_FLAT: Omit<NavItem, "children">[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    order: 0,
    parentId: null,
    allowedRoles: ["public"],
    isVisible: true,
  },

  {
    id: "public",
    label: "Public",
    href: "/public",
    order: 1,
    parentId: null,
    allowedRoles: ["public"],
    isVisible: true,
  },
  {
    id: "public-demo",
    label: "Demo",
    href: "/public/demo",
    order: 10,
    parentId: "public",
    allowedRoles: ["public"],
    isVisible: true,
  },
  {
    id: "public-pricing",
    label: "Pricing",
    href: "/public/pricing",
    order: 12,
    parentId: "public",
    allowedRoles: ["public"],
    isVisible: true,
  },
  {
    id: "dashboard",
    label: "dashboard",
    href: "/user/dashboard",
    order: 2,
    parentId: null,
    allowedRoles: ["user", "public"],
    isVisible: true,
  },
  {
    id: "dashboard-organization",
    label: "Organization",
    href: "/user/dashboard/organizations",
    order: 3,
    parentId: null,
    allowedRoles: ["public"],
    isVisible: true,
  },
  {
    id: "dashboard-projects",
    label: "Projects",
    href: "/user/dashboard/projects",
    order: 4,
    parentId: null,
    allowedRoles: ["public"],
    isVisible: true,
  },
  {
    id: "project-architecture",
    label: "Architecture",
    href: "/user/dashboard/projects/[slug]/architecture",
    order: 45,
    parentId: "dashboard-projects",
    allowedRoles: ["public", "user"],
    isVisible: true,
  },

  {
    id: "project-concept",
    label: "Concept",
    href: "/user/dashboard/projects/[slug]/concept",
    order: 40,
    parentId: "dashboard-projects",
    allowedRoles: ["public", "user"],
    isVisible: true,
  },
  {
    id: "project-db",
    label: "Database",
    href: "/user/dashboard/projects/[slug]/database",
    order: 44,
    parentId: "dashboard-projects",
    allowedRoles: ["public", "user"],
    isVisible: true,
  },

  {
    id: "project-Features",
    label: "Features",
    href: "/user/dashboard/projects/[slug]/features",
    order: 41,
    parentId: "dashboard-projects",
    allowedRoles: ["public", "user"],
    isVisible: true,
  },
  {
    id: "project-stack",
    label: "stack",
    href: "/user/dashboard/projects/[slug]/stack",
    order: 42,
    parentId: "dashboard-projects",
    allowedRoles: ["public", "user"],
    isVisible: true,
  },
  {
    id: "project-uxui",
    label: "UX/UI",
    href: "/user/dashboard/projects/[slug]/ux-design",
    order: 43,
    parentId: "dashboard-projects",
    allowedRoles: ["public", "user"],
    isVisible: true,
  },

  {
    id: "project-roadmap",
    label: "Roadmap",
    href: "/user/dashboard/projects/[slug]/roadmap",
    order: 46,
    parentId: "dashboard-projects",
    allowedRoles: ["public", "user"],
    isVisible: true,
  },

  {
    id: "admin",
    label: "Admin",
    href: "/admin",
    order: 5,
    parentId: null,
    allowedRoles: ["public", "admin"],
    isVisible: true,
  },
  {
    id: "admin-dashboard",
    label: "Dashboard",
    href: "/admin/dashboard",
    order: 50,
    parentId: "admin",
    allowedRoles: ["public", "admin"],
    isVisible: true,
  },

  {
    id: "dev",
    label: "Dev",
    href: "/dev",
    order: 6,
    parentId: null,
    allowedRoles: ["public"],
    isVisible: true,
  },
  {
    id: "dev-bs",
    label: "bs",
    href: "/dev/bs",
    order: 60,
    parentId: "dev",
    allowedRoles: ["public"],
    isVisible: true,
  },
];
