/**
 * CardBackgroundText component displays a card with a background image and text overlay.
 * It is used to showcase a service or product with a visually appealing design.
 * It accepts props for the title, subtitle, and image source.
 * @param {CardProps} props - The props for the card component.
 */

import { Text, View } from "../..";

import type { CardProps } from "./types";

const CardBackgroundText = ({ subtitle, title, image }: CardProps) => (
  <View
    className="min-h-[35vh] min-w-[10vw] flex-centered flex-col border-2 border-gray-200 py-2 rounded-lg relative"
    style={{
      backgroundPosition: "center",
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      backgroundImage: `url(${image})`,
    }}
  >
    <View className="absolute bottom-4 left-4 flex flex-col text-black">
      <Text aria-label={subtitle} aria-describedby={title}>
        {title}
      </Text>
      <Text
        className="font-bold text-3xl"
        aria-label={subtitle}
        aria-describedby={title}
      >
        {subtitle}
      </Text>
    </View>
  </View>
);

export default CardBackgroundText;
