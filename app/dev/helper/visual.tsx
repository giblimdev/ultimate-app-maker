//@/app/dev/helper/visual.tsx

//type : component
/*role : Affiche les éléments visuels : icônes Lucide, Emoji, polices, charte graphique */
/*fonctionnement : Présente une palette complète des ressources visuelles disponibles pour les développeurs */
//imports [lucide-react]
//exports [Visual]
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React, { useState } from "react";
import {
  Search,
  Copy,
  Check,
  Palette,
  Globe,
  FileText,
  Layout,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Grid3x3,
  List,
  Filter,
  X,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// ==================== DONNÉES ====================

const emojis = [
  { emoji: "📁", name: "Dossier", category: "files" },
  { emoji: "📄", name: "Fichier", category: "files" },
  { emoji: "📊", name: "Graphique", category: "data" },
  { emoji: "📈", name: "Tendance", category: "data" },
  { emoji: "📉", name: "Baisse", category: "data" },
  { emoji: "📋", name: "Liste", category: "ui" },
  { emoji: "📝", name: "Écrire", category: "ui" },
  { emoji: "📌", name: "Épingler", category: "ui" },
  { emoji: "🔍", name: "Rechercher", category: "actions" },
  { emoji: "🔎", name: "Zoom", category: "actions" },
  { emoji: "⭐", name: "Étoile", category: "ui" },
  { emoji: "🌟", name: "Brillant", category: "ui" },
  { emoji: "🔥", name: "Feu", category: "ui" },
  { emoji: "💡", name: "Idée", category: "ui" },
  { emoji: "🚀", name: "Rocket", category: "actions" },
  { emoji: "🎨", name: "Design", category: "ui" },
  { emoji: "📱", name: "Mobile", category: "devices" },
  { emoji: "💻", name: "Ordinateur", category: "devices" },
  { emoji: "🖥️", name: "Bureau", category: "devices" },
  { emoji: "⌨️", name: "Clavier", category: "devices" },
  { emoji: "🖱️", name: "Souris", category: "devices" },
  { emoji: "📦", name: "Package", category: "files" },
  { emoji: "🔧", name: "Outil", category: "ui" },
  { emoji: "⚡", name: "Éclair", category: "ui" },
  { emoji: "💎", name: "Diamant", category: "ui" },
  { emoji: "🎯", name: "Cible", category: "ui" },
  { emoji: "🏆", name: "Trophée", category: "ui" },
  { emoji: "🥇", name: "Or", category: "ui" },
  { emoji: "🥈", name: "Argent", category: "ui" },
  { emoji: "🥉", name: "Bronze", category: "ui" },
];

const lucideIcons = [
  { icon: "Home", name: "Home", category: "navigation" },
  { icon: "LayoutDashboard", name: "Dashboard", category: "navigation" },
  { icon: "Building2", name: "Building", category: "navigation" },
  { icon: "Users", name: "Users", category: "navigation" },
  { icon: "FolderKanban", name: "Projects", category: "navigation" },
  { icon: "Database", name: "Database", category: "data" },
  { icon: "GitBranch", name: "Git Branch", category: "dev" },
  { icon: "Palette", name: "Palette", category: "design" },
  { icon: "Rocket", name: "Rocket", category: "actions" },
  { icon: "Brain", name: "Brain", category: "dev" },
  { icon: "Zap", name: "Zap", category: "ui" },
  { icon: "Sparkles", name: "Sparkles", category: "ui" },
  { icon: "Shield", name: "Shield", category: "security" },
  { icon: "Settings", name: "Settings", category: "ui" },
  { icon: "HelpCircle", name: "Help", category: "ui" },
  { icon: "BarChart3", name: "Bar Chart", category: "data" },
  { icon: "Activity", name: "Activity", category: "data" },
  { icon: "TrendingUp", name: "Trending", category: "data" },
  { icon: "Award", name: "Award", category: "ui" },
  { icon: "Trophy", name: "Trophy", category: "ui" },
  { icon: "Clock", name: "Clock", category: "ui" },
  { icon: "Calendar", name: "Calendar", category: "ui" },
  { icon: "Package", name: "Package", category: "files" },
  { icon: "BookOpen", name: "Book", category: "ui" },
  { icon: "FileText", name: "File", category: "files" },
  { icon: "Wrench", name: "Wrench", category: "dev" },
  { icon: "Search", name: "Search", category: "actions" },
  { icon: "Filter", name: "Filter", category: "actions" },
  { icon: "Plus", name: "Plus", category: "actions" },
  { icon: "Minus", name: "Minus", category: "actions" },
  { icon: "Check", name: "Check", category: "actions" },
  { icon: "X", name: "X", category: "actions" },
  { icon: "Edit", name: "Edit", category: "actions" },
  { icon: "Trash2", name: "Delete", category: "actions" },
  { icon: "Copy", name: "Copy", category: "actions" },
  { icon: "Download", name: "Download", category: "actions" },
  { icon: "Upload", name: "Upload", category: "actions" },
  { icon: "Save", name: "Save", category: "actions" },
  { icon: "Share", name: "Share", category: "actions" },
  { icon: "Link", name: "Link", category: "actions" },
  { icon: "ExternalLink", name: "External", category: "actions" },
];

const fontSamples = [
  { name: "Thin", weight: "font-thin", text: "Le renard brun saute" },
  { name: "Light", weight: "font-light", text: "Le renard brun saute" },
  { name: "Regular", weight: "font-normal", text: "Le renard brun saute" },
  { name: "Medium", weight: "font-medium", text: "Le renard brun saute" },
  { name: "Semibold", weight: "font-semibold", text: "Le renard brun saute" },
  { name: "Bold", weight: "font-bold", text: "Le renard brun saute" },
];

const colorPalette = [
  { name: "Blue", hex: "#3B82F6", class: "bg-blue-500" },
  { name: "Purple", hex: "#8B5CF6", class: "bg-purple-500" },
  { name: "Pink", hex: "#EC4899", class: "bg-pink-500" },
  { name: "Indigo", hex: "#6366F1", class: "bg-indigo-500" },
  { name: "Teal", hex: "#14B8A6", class: "bg-teal-500" },
  { name: "Rose", hex: "#F43F5E", class: "bg-rose-500" },
  { name: "Amber", hex: "#F59E0B", class: "bg-amber-500" },
  { name: "Cyan", hex: "#06B6D4", class: "bg-cyan-500" },
  { name: "Emerald", hex: "#10B981", class: "bg-emerald-500" },
  { name: "Violet", hex: "#8B5CF6", class: "bg-violet-500" },
  { name: "Fuchsia", hex: "#D946EF", class: "bg-fuchsia-500" },
  { name: "Sky", hex: "#0EA5E9", class: "bg-sky-500" },
];

const gradients = [
  { name: "Blue to Purple", class: "from-blue-500 to-purple-500" },
  { name: "Purple to Pink", class: "from-purple-500 to-pink-500" },
  { name: "Rose to Orange", class: "from-rose-500 to-orange-500" },
  { name: "Teal to Cyan", class: "from-teal-500 to-cyan-500" },
  { name: "Indigo to Purple", class: "from-indigo-500 to-purple-500" },
  { name: "Emerald to Teal", class: "from-emerald-500 to-teal-500" },
];

const shadows = [
  { name: "shadow-sm", class: "shadow-sm" },
  { name: "shadow", class: "shadow" },
  { name: "shadow-md", class: "shadow-md" },
  { name: "shadow-lg", class: "shadow-lg" },
  { name: "shadow-xl", class: "shadow-xl" },
  { name: "shadow-2xl", class: "shadow-2xl" },
  { name: "shadow-blue-500/25", class: "shadow-blue-500/25 shadow-lg" },
  { name: "shadow-purple-500/25", class: "shadow-purple-500/25 shadow-lg" },
];

const fontSizes = [
  { name: "text-xs", class: "text-xs", size: "12px" },
  { name: "text-sm", class: "text-sm", size: "14px" },
  { name: "text-base", class: "text-base", size: "16px" },
  { name: "text-lg", class: "text-lg", size: "18px" },
  { name: "text-xl", class: "text-xl", size: "20px" },
  { name: "text-2xl", class: "text-2xl", size: "24px" },
  { name: "text-3xl", class: "text-3xl", size: "30px" },
  { name: "text-4xl", class: "text-4xl", size: "36px" },
];

// ==================== COMPOSANTS ====================

// Composant de recherche
function SearchBar({
  value,
  onChange,
  placeholder = "Rechercher...",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-9"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2"
        >
          <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
        </button>
      )}
    </div>
  );
}

// Composant de copie
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={handleCopy}
            className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4 text-gray-400 hover:text-gray-600" />
            )}
          </button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Copier</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

// ==================== PAGE PRINCIPALE ====================

function Visual() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("icons");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Filtrer les icônes
  const filteredIcons = lucideIcons.filter(
    (icon) =>
      (selectedCategory === "all" || icon.category === selectedCategory) &&
      icon.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Filtrer les émojis
  const filteredEmojis = emojis.filter(
    (emoji) =>
      (selectedCategory === "all" || emoji.category === selectedCategory) &&
      (emoji.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emoji.emoji.includes(searchQuery)),
  );

  const iconCategories = [
    "all",
    "navigation",
    "data",
    "dev",
    "design",
    "actions",
    "ui",
    "security",
    "files",
  ];
  const emojiCategories = ["all", "files", "data", "ui", "actions", "devices"];

  const categories = activeTab === "icons" ? iconCategories : emojiCategories;
  const items = activeTab === "icons" ? filteredIcons : filteredEmojis;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Palette className="w-8 h-8 text-orange-500" />
              Ressources Visuelles
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Icônes, émojis, polices et charte graphique
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="gap-1">
              {lucideIcons.length} icônes
            </Badge>
            <Badge variant="outline" className="gap-1">
              {emojis.length} émojis
            </Badge>
          </div>
        </header>

        {/* Tabs */}
        <Tabs
          defaultValue="icons"
          className="w-full"
          onValueChange={setActiveTab}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <TabsList>
              <TabsTrigger value="icons" className="gap-2">
                <Sparkles className="w-4 h-4" />
                Icônes
              </TabsTrigger>
              <TabsTrigger value="emojis" className="gap-2">
                <Globe className="w-4 h-4" />
                Émojis
              </TabsTrigger>
              <TabsTrigger value="typography" className="gap-2">
                <FileText className="w-4 h-4" />
                Typographie
              </TabsTrigger>
              <TabsTrigger value="colors" className="gap-2">
                <Layout className="w-4 h-4" />
                Charte
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-2">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder={
                  activeTab === "icons"
                    ? "Rechercher une icône..."
                    : "Rechercher un émoji..."
                }
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setViewMode(viewMode === "grid" ? "list" : "grid")
                }
                className="hidden sm:flex"
              >
                {viewMode === "grid" ? (
                  <List className="w-4 h-4" />
                ) : (
                  <Grid3x3 className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Filtres par catégorie */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <Badge
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                className="cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors"
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === "all" ? "Tous" : cat}
                {selectedCategory === cat && (
                  <X
                    className="w-3 h-3 ml-1 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCategory("all");
                    }}
                  />
                )}
              </Badge>
            ))}
          </div>

          {/* Contenu */}
          <TabsContent value="icons" className="space-y-4">
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3"
                  : "space-y-2"
              }
            >
              {filteredIcons.map(({ icon: IconName, name }) => {
                // Dynamically import the icon
                const Icon = require("lucide-react")[IconName];
                if (!Icon) return null;

                return (
                  <TooltipProvider key={name}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={`flex flex-col items-center gap-1 p-3 bg-white dark:bg-gray-800/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group cursor-pointer border border-transparent hover:border-orange-200 dark:hover:border-orange-800 ${
                            viewMode === "list" ? "flex-row gap-4" : ""
                          }`}
                        >
                          <Icon className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-orange-500 transition-colors" />
                          <span className="text-[10px] text-gray-500 dark:text-gray-400 text-center leading-tight">
                            {name}
                          </span>
                          {viewMode === "list" && (
                            <CopyButton
                              text={`<${IconName} className="w-4 h-4" />`}
                            />
                          )}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="text-xs font-mono">{`import { ${IconName} } from "lucide-react"`}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                );
              })}
              {filteredIcons.length === 0 && (
                <div className="col-span-full text-center py-12 text-gray-500">
                  Aucune icône trouvée
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="emojis" className="space-y-4">
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3"
                  : "space-y-2"
              }
            >
              {filteredEmojis.map(({ emoji, name }) => (
                <TooltipProvider key={name}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div
                        className={`flex flex-col items-center gap-1 p-3 bg-white dark:bg-gray-800/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group cursor-pointer border border-transparent hover:border-orange-200 dark:hover:border-orange-800 ${
                          viewMode === "list" ? "flex-row gap-4" : ""
                        }`}
                      >
                        <span className="text-2xl">{emoji}</span>
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 text-center leading-tight">
                          {name}
                        </span>
                        {viewMode === "list" && <CopyButton text={emoji} />}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">{name}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ))}
              {filteredEmojis.length === 0 && (
                <div className="col-span-full text-center py-12 text-gray-500">
                  Aucun émoji trouvé
                </div>
              )}
            </div>
          </TabsContent>

          {/* Typographie */}
          <TabsContent value="typography" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Polices - Inter</CardTitle>
                  <CardDescription>Différents poids de police</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {fontSamples.map((sample) => (
                    <div
                      key={sample.weight}
                      className="flex items-center justify-between p-2 border-b border-gray-100 dark:border-gray-800"
                    >
                      <span
                        className={`${sample.weight} text-gray-700 dark:text-gray-300`}
                      >
                        {sample.text}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {sample.name}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tailles de texte</CardTitle>
                  <CardDescription>Hiérarchie typographique</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {fontSizes.map((size) => (
                    <div
                      key={size.name}
                      className="flex items-center justify-between p-2 border-b border-gray-100 dark:border-gray-800"
                    >
                      <span
                        className={`${size.class} text-gray-700 dark:text-gray-300`}
                      >
                        Le renard brun saute
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {size.name} ({size.size})
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Monospace (Code)</CardTitle>
                  <CardDescription>Polices pour le code</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 font-mono text-sm bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg">
                    <p className="text-gray-700 dark:text-gray-300">
                      <span className="text-purple-500">const</span>{" "}
                      <span className="text-blue-500">App</span> = () {"=>"}{" "}
                      {"{"} <span className="text-green-500">return</span>{" "}
                      <span className="text-orange-500">&lt;div&gt;</span>Hello
                      <span className="text-orange-500">&lt;/div&gt;</span>{" "}
                      {"}"}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                      <span className="text-purple-500">function</span>{" "}
                      <span className="text-blue-500">useFetch</span>(
                      <span className="text-yellow-500">url</span>:{" "}
                      <span className="text-blue-500">string</span>) {"{"} ...{" "}
                      {"}"}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                      <span className="text-green-500">npm install</span> next
                      react react-dom
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                      <span className="text-orange-500">git commit</span> -m{" "}
                      <span className="text-green-500">
                        "feat: add new feature"
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Charte Graphique */}
          <TabsContent value="colors" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Couleurs */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    🎨 Palette de couleurs
                  </CardTitle>
                  <CardDescription>
                    Couleurs principales du projet
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {colorPalette.map((color) => (
                      <div
                        key={color.name}
                        className="flex items-center gap-3 p-2 rounded-lg border border-gray-100 dark:border-gray-800"
                      >
                        <div
                          className={`w-10 h-10 rounded-lg ${color.class} shadow-md flex-shrink-0`}
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {color.name}
                          </div>
                          <div className="text-xs text-gray-400">
                            {color.hex}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Gradients */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">🌈 Gradients</CardTitle>
                  <CardDescription>Dégradés disponibles</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {gradients.map((gradient) => (
                    <div
                      key={gradient.name}
                      className={`h-12 rounded-lg bg-gradient-to-r ${gradient.class} shadow-md flex items-center px-4`}
                    >
                      <span className="text-white text-xs font-medium">
                        {gradient.name}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Ombres */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">💫 Ombres (Shadows)</CardTitle>
                  <CardDescription>
                    Différentes intensités d&apos;ombres
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {shadows.map((shadow) => (
                      <div
                        key={shadow.name}
                        className={`p-4 bg-white dark:bg-gray-800 rounded-lg ${shadow.class} text-center text-xs text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-gray-700`}
                      >
                        {shadow.name}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Composants UI */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">🧩 Composants UI</CardTitle>
                  <CardDescription>Exemples de composants</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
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
                    <button className="px-4 py-2 bg-emerald-500 text-white text-sm rounded-lg hover:bg-emerald-600 transition-colors shadow-md">
                      Success
                    </button>
                    <button className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition-colors shadow-md">
                      Danger
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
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
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-xs rounded-full">
                      Badge
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 text-xs rounded-full">
                      Badge
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default Visual;
