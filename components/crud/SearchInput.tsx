//@/components/crud/SearchInput.tsx

/*
path: "components/crud/SearchInput.tsx",
    displayOrder: 27,
    role: "Champ de recherche avec debounce",
    responsibilities: [
      "Contrôler la valeur",
      "Débouncer 300ms",
      "Remonter la valeur au parent",
    ],
    fonctionnement: "Input contrôlé avec useEffect + setTimeout.",
    useby: ["components/crud/CrudToolbar.tsx"],
    props: [
      "value: string",
      "onChange: (value: string) => void",
      "placeholder?: string",
    ],
    imports: ["Input", "useEffect", "useState"],
    exports: [""],

    sideEffects: [],
    status: "a_creer",
    type: "generic",
*/

/**
 * Champ de recherche avec debounce intégré.
 * - L'utilisateur tape, la valeur est affichée immédiatement dans l'input.
 * - Après 300ms d'inactivité, onChange est appelé avec la valeur finale.
 * - Utilisé par CrudToolbar pour filtrer les données sans re-rendre à chaque frappe.
 */
// components/crud/SearchInput.tsx

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils"; // si vous avez la fonction cn, sinon utilisez la concaténation

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string; // <-- ajout
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Rechercher...",
  className, // <-- ajout
}: SearchInputProps) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [localValue, onChange, value]);

  return (
    <div className={cn("relative", className)}>
      {" "}
      {/* <-- application de className */}
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        placeholder={placeholder}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        className="pl-9"
      />
    </div>
  );
}
