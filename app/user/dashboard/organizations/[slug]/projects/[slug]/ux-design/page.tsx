// app/ux-design/page.tsx
/* Page de présentation de la partie UX/Design du projet */

"use client"; // nécessaire pour certaines animations interactives

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { motion } from "framer-motion"; // Ajoutez framer-motion si ce n'est pas déjà fait

// Import d'icônes Lucide React
import {
  Heart,
  Star,
  Zap,
  Moon,
  Sun,
  Smile,
  Coffee,
  Home,
  Settings,
  User,
  Bell,
  Mail,
  Camera,
  Music,
  Video,
  Book,
  MapPin,
  Calendar,
  Clock,
  Cloud,
  Download,
  Upload,
  Share,
  Trash,
  Edit,
  Plus,
  Minus,
  Check,
  X,
  ArrowRight,
  ArrowLeft,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Info,
  Shield,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  MessageCircle,
  Phone,
  Wifi,
  Battery,
  Volume2,
  Mic,
  Headphones,
  Gift,
  Award,
  Flag,
  Folder,
  FileText,
  Image,
  Grid,
  List,
  Layout,
  Menu,
  MoreVertical,
  MoreHorizontal,
  Palette,
  Sparkles,
} from "lucide-react";

// Liste des 50 composants shadcn/ui (exhaustive)
const shadcnComponents = [
  "Button",
  "Card",
  "Badge",
  "Input",
  "Label",
  "Switch",
  "Select",
  "Separator",
  "Slider",
  "Checkbox",
  "RadioGroup",
  "Progress",
  "Table",
  "Tabs",
  "Textarea",
  "Alert",
  "Dialog",
  "DropdownMenu",
  "Popover",
  "Tooltip",
  "Accordion",
  "Avatar",
  "Calendar",
  "Command",
  "DatePicker",
  "Drawer",
  "Form",
  "HoverCard",
  "Menubar",
  "NavigationMenu",
  "Pagination",
  "Sheet",
  "Skeleton",
  "Sonner",
  "Toast",
  "Toggle",
  "ToggleGroup",
  "AlertDialog",
  "AspectRatio",
  "Breadcrumb",
  "Carousel",
  "Chart",
  "Collapsible",
  "Combobox",
  "ContextMenu",
  "DataTable",
  "Resizable",
  "ScrollArea",
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function Page() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Fond avec dégradé coloré et motif */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900" />
      <div className="fixed inset-0 -z-10 opacity-30"></div>

      <div className="container mx-auto px-4 py-12 space-y-20 relative z-10">
        {/* Section héroïque avec animation */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-center space-y-6 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 dark:bg-gray-800/40 backdrop-blur-sm px-4 py-2 text-sm font-medium shadow-sm">
            <Palette className="h-4 w-4 text-purple-600" />
            <span>Design System</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
            UX / Design
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
            En tant que UX/UI designer, je souhaite un{" "}
            <span className="font-semibold text-purple-600">
              design moderne et coloré
            </span>{" "}
            pour l'application <strong>Ultimate App Maker</strong>. <br />
            Une interface utilisateur{" "}
            <span className="underline decoration-pink-500">
              intuitive et attrayante
            </span>{" "}
            pour améliorer l'expérience utilisateur et faciliter la navigation à
            travers toutes les fonctionnalités.
          </p>
          <div className="flex justify-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              Explorer les composants
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="backdrop-blur-sm bg-white/30 dark:bg-gray-800/30"
            >
              Voir la documentation
            </Button>
          </div>
        </motion.section>

        {/* Section composants shadcn/ui */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="space-y-8"
        >
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold">
              Composants{" "}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                shadcn/ui
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Une bibliothèque de composants accessibles, personnalisables et
              prêts à l'emploi.
            </p>
          </div>
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {shadcnComponents.map((comp) => (
              <motion.div
                key={comp}
                variants={fadeInUp}
                whileHover={{ scale: 1.03 }}
              >
                <Card className="backdrop-blur-sm bg-white/40 dark:bg-gray-800/40 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="p-4">
                    <CardTitle className="text-sm font-mono text-center">
                      {comp}
                    </CardTitle>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Section icônes Lucide React */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="space-y-8"
        >
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold">
              Icônes{" "}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Lucide React
              </span>
            </h2>
            <p className="text-muted-foreground">
              Plus de 1000 icônes élégantes et uniformes pour enrichir
              l'interface.
            </p>
          </div>
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-4"
          >
            {[
              Heart,
              Star,
              Zap,
              Moon,
              Sun,
              Smile,
              Coffee,
              Home,
              Settings,
              User,
              Bell,
              Mail,
              Camera,
              Music,
              Video,
              Book,
              MapPin,
              Calendar,
              Clock,
              Cloud,
              Download,
              Upload,
              Share,
              Trash,
              Edit,
              Plus,
              Minus,
              Check,
              X,
              ArrowRight,
              ArrowLeft,
              ChevronUp,
              ChevronDown,
              ChevronLeft,
              ChevronRight,
              AlertCircle,
              Info,
              Shield,
              Lock,
              Unlock,
              Eye,
              EyeOff,
              MessageCircle,
              Phone,
              Wifi,
              Battery,
              Volume2,
              Mic,
              Headphones,
              Gift,
              Award,
              Flag,
              Folder,
              FileText,
              Image,
              Grid,
              List,
              Layout,
              Menu,
              MoreVertical,
              MoreHorizontal,
              Sparkles,
            ].map((Icon, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ scale: 1.1, rotate: 3 }}
              >
                <Card className="flex flex-col items-center p-4 backdrop-blur-sm bg-white/30 dark:bg-gray-800/30 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                  <Icon className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                  <span className="text-xs mt-2 text-muted-foreground truncate w-full text-center">
                    {Icon.displayName || Icon.name}
                  </span>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <p className="text-center text-sm text-muted-foreground">
            + des centaines d'autres disponibles dans la bibliothèque Lucide
            React
          </p>
        </motion.section>

        {/* Démo interactive améliorée */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="space-y-8"
        >
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold">
              Aperçu en{" "}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                action
              </span>
            </h2>
            <p className="text-muted-foreground">
              Des composants interactifs pour illustrer la richesse du design
              system.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="backdrop-blur-md bg-white/50 dark:bg-gray-800/50 border border-white/30 shadow-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Formulaire dynamique
                </CardTitle>
                <CardDescription>
                  Champs stylisés avec shadcn/ui
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="exemple@domaine.fr"
                    className="bg-white/70 dark:bg-gray-900/70"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Rôle</Label>
                  <Select>
                    <SelectTrigger className="bg-white/70 dark:bg-gray-900/70">
                      <SelectValue placeholder="Choisir un rôle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Administrateur</SelectItem>
                      <SelectItem value="user">Utilisateur</SelectItem>
                      <SelectItem value="guest">Invité</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Switch id="notifications" />
                    <Label htmlFor="notifications">
                      Activer les notifications
                    </Label>
                  </div>
                  <Badge
                    variant="outline"
                    className="bg-purple-100 dark:bg-purple-900"
                  >
                    Recommandé
                  </Badge>
                </div>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90">
                  Envoyer
                </Button>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-md bg-white/50 dark:bg-gray-800/50 border border-white/30 shadow-2xl">
              <CardHeader>
                <CardTitle>Notifications & Progression</CardTitle>
                <CardDescription>
                  Alertes, badges et barres de progression
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <Alert className="border-l-4 border-purple-500 bg-purple-50/50 dark:bg-purple-950/30">
                  <AlertCircle className="h-4 w-4 text-purple-600" />
                  <AlertTitle>Information</AlertTitle>
                  <AlertDescription>
                    Ceci est une alerte utilisant le composant Alert.
                  </AlertDescription>
                </Alert>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progression du design</span>
                    <span className="font-mono">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="default" className="bg-purple-600">
                    Nouveau
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-pink-100 text-pink-800 dark:bg-pink-900"
                  >
                    En cours
                  </Badge>
                  <Badge variant="destructive">Annulé</Badge>
                  <Badge variant="outline">Brouillon</Badge>
                </div>
                <Tabs defaultValue="onglet1" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-white/50 dark:bg-gray-800/50">
                    <TabsTrigger value="onglet1">Design</TabsTrigger>
                    <TabsTrigger value="onglet2">Code</TabsTrigger>
                  </TabsList>
                  <TabsContent value="onglet1" className="p-2">
                    <p className="text-sm">
                      Exploration des palettes de couleurs, typographies et
                      composants.
                    </p>
                  </TabsContent>
                  <TabsContent value="onglet2" className="p-2">
                    <p className="text-sm">
                      Intégration avec shadcn/ui et Tailwind CSS.
                    </p>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </motion.section>

        {/* Call to action final */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center py-12"
        >
          <Card className="max-w-2xl mx-auto backdrop-blur-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-white/30">
            <CardContent className="p-8 space-y-4">
              <h3 className="text-2xl font-bold">
                Prêt à créer des interfaces modernes ?
              </h3>
              <p className="text-muted-foreground">
                Ultimate App Maker vous fournit tous les outils pour un design
                rapide et cohérent.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600"
              >
                Commencer maintenant
                <Sparkles className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
