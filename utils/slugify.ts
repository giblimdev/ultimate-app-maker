// utils/slugify.ts
/**
 * Convertit une chaîne de caractères en slug (format URL-friendly)
 * @param text - Le texte à transformer
 * @returns Le slug généré (minuscules, sans accents, tirets à la place des espaces)
 *
 * @example
 * slugify("Bonjour le monde!") // "bonjour-le-monde"
 * slugify("Café & thé")        // "cafe-the"
 * slugify("  --Espaces--  ")    // "espaces"
 */
export function slugify(text: string): string {
  if (!text) return "";

  return text
    .toString()
    .normalize("NFD") // décompose les caractères accentués (é -> e + ◌́)
    .replace(/[\u0300-\u036f]/g, "") // supprime les diacritiques
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // remplace les espaces par des tirets
    .replace(/[^\w-]+/g, "") // supprime tout caractère non alphanumérique (sauf - et _)
    .replace(/--+/g, "-") // remplace les tirets multiples par un seul
    .replace(/^-+|-+$/g, ""); // supprime les tirets en début et fin
}
