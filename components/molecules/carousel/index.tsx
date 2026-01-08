"use client";

import { useState } from "react";

import { ButtonIcon, CardBackgroundText, Image, View } from "../..";

import type { CarouselProps } from "./types";

const Carousel = ({
  images = [],
  title,
  subtitle,
  height = 100,
  width,
  className = "",
}: CarouselProps) => {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < images.length - 1) {
      setIndex(index + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <View className={`w-full `.concat(className)}>
      <View className="overflow-hidden">
        <View
          className="flex"
          style={{
            transform: `translateX(-${index * (Number(height) + 32)}px)`,
          }}
        >
          {images.map(({ src }, i) => (
            <View key={i} className="min-w-full flex justify-center mx-4">
              {title ? (
                <CardBackgroundText
                  image={src}
                  title={title}
                  subtitle={subtitle}
                />
              ) : (
                <Image
                  height={height}
                  width={width}
                  src={src}
                  alt={`slide-${i}`}
                  className="object-cover rounded-lg"
                />
              )}
            </View>
          ))}
        </View>
      </View>
      <View className="flex gap-4 mt-4">
        <ButtonIcon
          iconLeft={{ name: "chevron-left" }}
          action={prev}
          disabled={index === 0}
          className="p-2 border rounded-full disabled:opacity-50"
        />
        <ButtonIcon
          iconRight={{ name: "chevron-right" }}
          action={next}
          disabled={index === images.length - 1}
          className="p-2 border rounded-full disabled:opacity-50"
        />
      </View>
    </View>
  );
};

export default Carousel;
