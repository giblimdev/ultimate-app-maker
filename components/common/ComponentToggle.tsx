// components/layout/ComponentToggle.tsx

///type : component
/*role : Affiche ou masque un composant en fonction de son nom */
/*fonctionnement : Reçoit un nom de composant en props et affiche le composant correspondant */
//imports []
//exports [ComponentToggle]
//useby [Layout, Page]
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

// Interface pour les props
interface ComponentToggleProps {
  /** Nom du composant à afficher */
  componentName: string;
  /** Composants disponibles avec leur nom et leur élément */
  components: {
    name: string;
    component: React.ReactNode;
  }[];
  /** Nom du composant actif par défaut */
  defaultActive?: string;
  /** Classe CSS personnalisée pour le conteneur */
  className?: string;
  /** Callback lors du changement de composant */
  onComponentChange?: (componentName: string) => void;
}

/**
 * Composant qui permet d'afficher/masquer des composants par nom
 */
export function ComponentToggle({
  componentName,
  components,
  defaultActive,
  className,
  onComponentChange,
}: ComponentToggleProps) {
  const [activeComponent, setActiveComponent] = useState<string>(
    defaultActive || componentName,
  );

  // Mettre à jour le composant actif quand componentName change
  useEffect(() => {
    if (componentName && components.some((c) => c.name === componentName)) {
      setActiveComponent(componentName);
      onComponentChange?.(componentName);
    }
  }, [componentName, components, onComponentChange]);

  // Trouver le composant à afficher
  const currentComponent = components.find((c) => c.name === activeComponent);

  // Si aucun composant trouvé, afficher un message
  if (!currentComponent) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <p>Composant "{activeComponent}" non trouvé</p>
        <p className="text-sm">
          Composants disponibles : {components.map((c) => c.name).join(", ")}
        </p>
      </div>
    );
  }

  return (
    <div className={cn("w-full", className)}>{currentComponent.component}</div>
  );
}

// ============================================
// COMPOSANT AVEC LISTE DE COMPOSANTS
// ============================================

interface ComponentSelectorProps {
  /** Liste des composants disponibles */
  components: {
    name: string;
    label: string;
    component: React.ReactNode;
    icon?: React.ElementType;
    badge?: string;
  }[];
  /** Nom du composant actif par défaut */
  defaultActive?: string;
  /** Classe CSS personnalisée */
  className?: string;
  /** Callback lors du changement */
  onComponentChange?: (componentName: string) => void;
  /** Afficher les boutons de sélection */
  showSelector?: boolean;
}

/**
 * Composant avec sélecteur pour choisir quel composant afficher
 */
export function ComponentSelector({
  components,
  defaultActive,
  className,
  onComponentChange,
  showSelector = true,
}: ComponentSelectorProps) {
  const [activeComponent, setActiveComponent] = useState<string>(
    defaultActive || components[0]?.name || "",
  );

  const currentComponent = components.find((c) => c.name === activeComponent);

  const handleSelect = (name: string) => {
    setActiveComponent(name);
    onComponentChange?.(name);
  };

  return (
    <div className={cn("w-full", className)}>
      {/* Sélecteur de composants */}
      {showSelector && (
        <div className="flex flex-wrap gap-2 mb-4">
          {components.map((comp) => {
            const isActive = activeComponent === comp.name;
            const Icon = comp.icon;

            return (
              <button
                key={comp.name}
                onClick={() => handleSelect(comp.name)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-blue-500 text-white shadow-md shadow-blue-500/25"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700",
                )}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {comp.label}
                {comp.badge && (
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-xs",
                      isActive ? "bg-white/20" : "bg-gray-200 dark:bg-gray-700",
                    )}
                  >
                    {comp.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Composant actif */}
      {currentComponent ? (
        <div className="transition-all duration-200">
          {currentComponent.component}
        </div>
      ) : (
        <p className="text-muted-foreground">Aucun composant sélectionné</p>
      )}
    </div>
  );
}

// ============================================
// EXEMPLES D'UTILISATION
// ============================================

/*
// Exemple 1: Toggle simple
<ComponentToggle
  componentName="dashboard"
  components={[
    { name: "dashboard", component: <DashboardComponent /> },
    { name: "profile", component: <ProfileComponent /> },
    { name: "settings", component: <SettingsComponent /> },
  ]}
/>

// Exemple 2: Avec sélecteur
<ComponentSelector
  components={[
    { 
      name: "dashboard", 
      label: "Dashboard", 
      component: <DashboardComponent />,
      icon: LayoutDashboard,
      badge: "actif"
    },
    { 
      name: "profile", 
      label: "Profil", 
      component: <ProfileComponent />,
      icon: User
    },
    { 
      name: "settings", 
      label: "Paramètres", 
      component: <SettingsComponent />,
      icon: Settings,
      badge: "3"
    },
  ]}
  defaultActive="dashboard"
  onComponentChange={(name) => console.log("Composant changé:", name)}
/>

// Exemple 3: Sans sélecteur (contrôlé par l'extérieur)
<ComponentToggle
  componentName={activeComponentName}
  components={components}
  onComponentChange={setActiveComponentName}
/>

// Exemple 4: Avec des composants dynamiques
const components = useMemo(() => [
  { name: "home", component: <HomePage /> },
  { name: "about", component: <AboutPage /> },
  { name: "contact", component: <ContactPage /> },
], []);

<ComponentToggle
  componentName={route}
  components={components}
/>
*/
