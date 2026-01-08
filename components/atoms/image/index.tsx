/**
 * @name Image
 * @description Renders an optimized Image component using Next.js Image.
 * @constructor
 * @param {string} alt - Alternative text description for accessibility
 * @param {number} height - Height of the image component in pixels
 * @param {number} width - Width of the image component in pixels
 * @param {string} src - The image source URL or path
 * @param {number} quality - Image quality (1-100)
 * @param {'lazy' | 'eager'} loading - Loading behavior
 * @param {'sync' | 'async' | 'auto'} decoding - Image decoding hint
 * @param {boolean} priority - Whether the image should be preloaded
 * @returns {ReactNode} Image element
 * @see https://nextjs.org/docs/pages/api-reference/components/image
 */

import React, { useMemo } from "react";
import Img from "next/image";

import { ImageSizes } from "./types";

import type { ImageProps } from "@/components/types";

const prefixes = ["min-h", "min-w", "max-h", "max-w", "h", "w"];
// Crear regex para capturar prefix y suffix
const sizeRegex = new RegExp(`(${prefixes.join("|")})-(\\w+)`, "g");
const Image: React.FC<ImageProps> = ({
  className = "",
  alt = "image",
  src = "https://www.axelerant.com/hubfs/Imported_Blog_Media/nextjs_image1.jpg",
  width: propWidth = 100,
  height: propHeight = 100,
  ...rest
}) => {
  const {
    width,
    height,
    className: cls,
  } = useMemo(() => {
    let w = propWidth;
    let h = propHeight;
    const clsName = Array.isArray(className) ? className.join(" ") : className;
    for (const match of clsName.matchAll(sizeRegex)) {
      const prefix = match[1]!;
      const suffix = match[2]!;
      if (suffix in ImageSizes) {
        const size = ImageSizes[suffix as keyof typeof ImageSizes];
        if (prefix.includes("w")) w = size;
        if (prefix.includes("h")) h = size;
      }
    }
    return { width: w, height: h, className: clsName };
  }, [className, propWidth, propHeight]);

  return (
    <Img
      alt={alt}
      src={src}
      width={width}
      height={height}
      className={cls}
      {...rest}
    />
  );
};

export default React.memo(Image);
