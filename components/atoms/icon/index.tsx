import { IconSizes, IconSources, IconTypes } from "./types";

import type { JSX } from "react";
import type { IconProps } from "@/components/types";

const prefixes = ["text", "color"];

// 1. Construir la RegExp con grupos de captura
// La expresión es: (\b(text|color|bg)-([^\s]+))
//   - Primer grupo (): Captura la palabra completa (ej. "text-lg")
//   - Segundo grupo (): Captura solo el prefijo (ej. "text")
//   - Tercer grupo (): Captura el resto de la palabra después del guion
const regex = new RegExp(String.raw`\b(?:${prefixes.join("|")})-([^\s]+)`, "g");
const defaultType = IconTypes[0]; // 'solid'

/**
 * @description Atomic component to render icons from different sources (FontAwesome, BoxIcons).
 * Supports dynamic class parsing for size and styles.
 * @param {IconProps} props - Component properties.
 * @param {string} props.name - Name of the icon, can include source and type (e.g., "name:source:type").
 * @param {keyof typeof IconSizes} [props.size="md"] - Size of the icon.
 * @param {string} [props.className=""] - Additional CSS classes.
 * @returns {JSX.Element} The rendered icon element.
 */
const Icon = ({
  name,
  size = "md",
  className = "",
  ...props
}: IconProps): JSX.Element => {
  let iconClasses = "";
  let iconName = name;
  let iconSource = "fa";
  let iconType = defaultType;
  const styles = Array.isArray(className) ? className.join(" ") : className;

  // Parse name if it includes format specifications
  if (name.includes(":")) {
    const parts = name.split(":");
    iconName = parts[0] ?? "question-mark";
    iconSource = parts[1] as keyof typeof IconSources;
    iconType = parts[2] ?? defaultType;
    iconClasses = parts[3] ?? "";
    size = (parts[4] as keyof typeof IconSizes) ?? size;
  }

  // 2. Usar el método matchAll() para obtener las capturas
  // matchAll() devuelve un iterador con todos los grupos de captura.
  const matches = [...styles.matchAll(regex)];

  // 3. Procesar los resultados para obtener solo la parte deseada
  const suffixes = matches.map((match) => match[1]);
  suffixes.forEach((suffix) => {
    if (suffix && Object.keys(IconSizes).includes(suffix)) {
      size = suffix as keyof typeof IconSizes;
    }
  });

  switch (iconSource) {
    case "fa":
      iconClasses = `${iconSource}-${iconType} ${iconSource}-${iconName} ${iconSource}-${size}`;
      break;
    case "bx":
      iconClasses = `${iconType} ${iconSource}-${iconName} ${iconSource}-${size}`;
      break;
  }

  // Add any additional classes
  const combinedClasses = className
    ? `${iconClasses} ${className}`
    : iconClasses;

  // Create a properly typed copy of props to handle aria attributes
  const accessibilityProps = { ...props } as Record<string, unknown>;

  // Only set aria-hidden if no aria-label is provided
  if (!("aria-label" in accessibilityProps)) {
    accessibilityProps["aria-hidden"] = "true";
  }

  return <i {...accessibilityProps} className={combinedClasses} />;
};

export default Icon;
