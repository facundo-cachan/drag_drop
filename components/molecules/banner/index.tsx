"use client";

import { useEffect, useState } from "react";

import { Button, Icon, Text, View } from "../..";

import type BannerProps from "./types";

const Banner = ({
  id = "carousel",
  slides = [],
  autoPlay = false,
  interval = 5000,
  showIndicators = true,
  showControls = false,
  className = "",
}: BannerProps) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPlaying, _] = useState(autoPlay);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, interval);

    return () => clearInterval(timer);
  }, [isPlaying, interval, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlideData = slides[currentSlide];

  if (!currentSlideData) {
    return null;
  }

  return (
    <View
      id={id}
      className={`p-4 ${className}`}
      style={{
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundImage: `url()`,
      }}
    >
      <Text type="h1" className="text-5xl font-extrabold mb-4">
        {currentSlideData.title}
      </Text>
      <Text type="h2" className="text-3xl font-bold">
        {currentSlideData.subtitle}
      </Text>
      <Text type="p" className="text-lg">
        {currentSlideData.description}
      </Text>

      <View className="mt-12">
        {currentSlideData.cta?.text && (
          <Button action={currentSlideData.cta.action ?? (() => {})}>
            {currentSlideData.cta.text}
          </Button>
        )}
      </View>
      {showControls && (
        <View className="absolute bottom-0 flex items-center justify-between p-4 border-2">
          <Button
            action={prevSlide}
            className="border-2 border-gray-300 rounded-full p-2 shadow-md hover:bg-gray-100 transition px-4"
          >
            <Icon name="chevron-left" className="w-6 h-6 text-gray-600" />
          </Button>
          <Button
            action={nextSlide}
            className="border-2 border-gray-300 rounded-full p-2 shadow-md hover:bg-gray-100 transition px-4"
          >
            <Icon name="chevron-right" className="w-6 h-6 text-gray-600" />
          </Button>
        </View>
      )}
      {showIndicators && (
        <View className="absolute bg-transparent fixed bottom-0 left-0 right-0">
          {slides.map((_, index) => (
            <Button
              key={`indicator-${index}`}
              action={() => goToSlide(index)}
              className={`w-8 h-8 rounded-full transition-all duration-200 border ${
                index === currentSlide
                  ? "bg-red-800"
                  : "bg-red-400 hover:bg-gray-600"
              }`}
            />
          ))}
        </View>
      )}
    </View>
  );
};

export default Banner;
