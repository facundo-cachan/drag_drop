import type { ImageProps } from "@/components/types";

export interface CarouselProps {
  images: Array<ImageProps>;
  height?: ImageProps["height"];
  width?: ImageProps["width"];
  subtitle?: string;
  title?: string;
  className?: string;
}
