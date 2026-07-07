export interface FileEntry {
  path: string;
  displayOrder: number;
  role: string;
  responsibilities: string[];
  fonctionnement: string;
  useby: string[]; // toujours renseigné, jamais vide si consommé
  props?: string[];
  imports?: string[];
  exports?: string[];
  note?: string;
  status: "existant" | "a_creer" | "a_modifier"; // état réel par rapport au code actuel
  type:
    | "page"
    | "component"
    | "hook"
    | "server"
    | "action"
    | "store"
    | "validation"
    | "generic"
    | "autre";
}
