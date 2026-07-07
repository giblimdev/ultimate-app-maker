//@/lib/utils/slugify.ts

/**
 * Convertit une chaîne en slug compatible avec SLUG_REGEX
 * de lib/validation/workspace.ts (minuscules, tirets simples).
 */
export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // retire les accents (é -> e)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-") // tout ce qui n'est pas alphanum -> tiret
    .replace(/^-+|-+$/g, "") // trim des tirets en début/fin
    .replace(/-{2,}/g, "-"); // supprime les doublons de tirets
}
