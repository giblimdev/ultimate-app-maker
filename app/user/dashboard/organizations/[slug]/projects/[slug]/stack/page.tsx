// app/stack/page.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  Atom,
  Palette,
  LayoutGrid,
  Database,
  Key,
  CheckCircle,
  FileText,
  Store,
  Move,
  Code,
  GitGraph,
  Highlighter,
  Bell,
  Star,
  Merge,
  Moon,
  Component,
  Shapes,
  Braces,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

interface TechItem {
  name: string;
  version: string;
  category: string;
  icon: LucideIcon;
  description: string;
  gradient: string;
}

const techStack: TechItem[] = [
  {
    name: "Next.js",
    version: "16.2.6",
    category: "Framework",
    icon: Rocket,
    description:
      "React framework with hybrid rendering, App Router, and production-ready optimizations.",
    gradient: "from-gray-800 to-gray-900",
  },
  {
    name: "React",
    version: "19.2.4",
    category: "UI Library",
    icon: Atom,
    description:
      "Declarative component-based UI library with the latest React 19 features.",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    name: "Tailwind CSS",
    version: "4.x",
    category: "Styling",
    icon: Palette,
    description:
      "Utility-first CSS framework for rapid custom designs with v4 enhancements.",
    gradient: "from-teal-400 to-sky-500",
  },
  {
    name: "Framer Motion",
    version: "12.0.10",
    category: "Animation",
    icon: Sparkles,
    description:
      "Production-ready animation library for React with declarative animations, gestures, and layout transitions.",
    gradient: "from-purple-400 to-pink-500",
  },
  {
    name: "shadcn/ui",
    version: "4.8.0",
    category: "Component Library",
    icon: LayoutGrid,
    description:
      "Beautifully designed, accessible components built on Radix UI and Tailwind.",
    gradient: "from-rose-400 to-orange-500",
  },
  {
    name: "Prisma",
    version: "7.8.0",
    category: "Database ORM",
    icon: Database,
    description:
      "Type-safe database client and ORM with auto-completion and migrations.",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    name: "Better Auth",
    version: "1.6.11",
    category: "Authentication",
    icon: Key,
    description:
      "Flexible and secure authentication system for Next.js applications.",
    gradient: "from-amber-500 to-yellow-600",
  },
  {
    name: "Zod",
    version: "4.4.3",
    category: "Validation",
    icon: CheckCircle,
    description: "TypeScript-first schema validation and parsing library.",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    name: "React Hook Form",
    version: "7.76.1",
    category: "Forms",
    icon: FileText,
    description:
      "Performant form library with built-in validation and minimal re-renders.",
    gradient: "from-pink-500 to-rose-600",
  },
  {
    name: "Zustand",
    version: "5.0.13",
    category: "State Management",
    icon: Store,
    description:
      "Small, fast, and scalable state management with minimal boilerplate.",
    gradient: "from-purple-500 to-violet-600",
  },
  {
    name: "dnd-kit",
    version: "6.3.1",
    category: "Drag & Drop",
    icon: Move,
    description:
      "Modern, accessible drag-and-drop toolkit for complex interactions.",
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    name: "Monaco Editor",
    version: "4.7.0",
    category: "Code Editor",
    icon: Code,
    description:
      "VS Code's powerful code editor component for React applications.",
    gradient: "from-gray-600 to-gray-800",
  },
  {
    name: "Mermaid",
    version: "11.15.0",
    category: "Diagramming",
    icon: GitGraph,
    description:
      "Generate diagrams and flowcharts from text using markdown-like syntax.",
    gradient: "from-fuchsia-500 to-pink-600",
  },
  {
    name: "Shiki",
    version: "4.1.0",
    category: "Syntax Highlighter",
    icon: Highlighter,
    description: "Beautiful, fast syntax highlighting with TextMate grammars.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    name: "Sonner",
    version: "2.0.7",
    category: "Notifications",
    icon: Bell,
    description:
      "Customizable, accessible toast notifications with rich animations.",
    gradient: "from-orange-500 to-red-600",
  },
  {
    name: "Lucide React",
    version: "1.16.0",
    category: "Icons",
    icon: Star,
    description: "Beautiful, consistent open-source icon set for React.",
    gradient: "from-yellow-400 to-amber-500",
  },
  {
    name: "Radix UI",
    version: "1.4.3",
    category: "Primitives",
    icon: Component,
    description:
      "Unstyled, accessible UI primitives for building high-quality components.",
    gradient: "from-slate-500 to-gray-600",
  },
  {
    name: "next-themes",
    version: "0.4.6",
    category: "Theming",
    icon: Moon,
    description: "Effortless dark/light theme management for Next.js apps.",
    gradient: "from-indigo-400 to-purple-500",
  },
  {
    name: "tailwind-merge",
    version: "3.6.0",
    category: "Utilities",
    icon: Merge,
    description: "Merge Tailwind CSS classes without style conflicts.",
    gradient: "from-cyan-400 to-blue-500",
  },
];

const categories = ["All", ...new Set(techStack.map((tech) => tech.category))];

// Variants pour les animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

const heroVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function StackPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredTech =
    selectedCategory === "All"
      ? techStack
      : techStack.filter((tech) => tech.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section avec animation */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/6 to-transparent opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span className="text-white/90 text-sm font-medium">
              Modern Tech Stack
            </span>
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Ultimate App Maker
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            A curated collection of cutting-edge technologies powering the next
            generation of web applications
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-white font-semibold">
                {techStack.length}+
              </span>
              <span className="text-white/80 ml-1">Technologies</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-white font-semibold">
                {categories.length - 1}
              </span>
              <span className="text-white/80 ml-1">Categories</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50/20 to-transparent"></div>
      </motion.div>

      {/* Categories Filter Bar avec animation sticky */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-indigo-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Stack Grid avec animations */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredTech.map((tech) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  layout
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100 overflow-hidden"
                >
                  {/* Gradient Top Bar */}
                  <div
                    className={`h-2 bg-gradient-to-r ${tech.gradient}`}
                  ></div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <motion.div
                        whileHover={{ rotate: 5, scale: 1.05 }}
                        className={`p-3 rounded-xl bg-gradient-to-br ${tech.gradient} shadow-md`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                        v{tech.version}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                      {tech.name}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {tech.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                        {tech.category}
                      </span>
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center"
                      >
                        <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Message si aucun résultat (au cas où) */}
        {filteredTech.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500">
              Aucune technologie dans cette catégorie.
            </p>
          </div>
        )}
      </div>

      {/* Footer Note */}
      <div className="border-t border-gray-200 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="text-gray-500 text-sm">
            Built with ❤️ using modern web technologies • Production-ready stack
          </p>
        </div>
      </div>
    </div>
  );
}
