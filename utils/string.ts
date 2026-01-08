/**
 * Obtiene las iniciales de un nombre, extrayendo la primera letra del primer y último término.
 * Ejemplo: "Facundo Cachan" -> "FC"
 *
 * @param {string} text El texto del cual extraer las iniciales.
 * @returns {string} Las iniciales en mayúsculas.
 */
export const getInitials = (text: string): string => {
  if (!text) return "";

  const words = text.trim().split(/\s+/);

  if (words.length === 0) return "";

  const filteredWords = words.filter((w) => w.toLowerCase() !== "de");

  if (filteredWords.length === 1) {
    return filteredWords[0].charAt(0).toUpperCase();
  }

  // Toma la primera letra de la primera palabra y de la última palabra
  return (filteredWords[0].charAt(0) + filteredWords[filteredWords.length - 1].charAt(0)).toUpperCase();
};
