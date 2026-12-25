import { useState } from "react";
import {
  FlatList,
  Pressable,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import Svg, {
  Defs,
  ClipPath,
  Path,
  Rect,
  Image as SvgImage,
  LinearGradient,
  Stop,
} from "react-native-svg";
import HeroCards from "./HeroCards";

const slides = [
  {
    id: "1",
    title: "Good Coffee.\nBetter Vibes.",
    subtitle: "Freshly brewed, just for you.",
    button: "Order Now →",
    image: require("@/assets/images/carousel/img-1.png"),
  },
  {
    id: "2",
    title: "Your Matcha\nMoment.",
    subtitle: "Smooth, creamy and made to brighten your day.",
    button: "Explore Drinks →",
    image: require("@/assets/images/carousel/img-2.png"), // swap for img-2
  },
  {
    id: "3",
    title: "Something Sweet\nAwaits.",
    subtitle: "Delicious treats for your coffee moments.",
    button: "Explore Pastries →",
    image: require("@/assets/images/carousel/img-3.png"), // swap for img-3
  },
];

const HEIGHT = 220;

const getShape = (w, h) => `
  M 0 53
  Q 0 23 30 23
  C ${w * 0.22} 21, ${w * 0.34} 11, ${w * 0.49} 5
  C ${w * 0.58} 1, ${w * 0.67} 0, ${w * 0.77} 0
  L ${w - 30} 3
  Q ${w} 4 ${w} 34
  L ${w} ${h - 30}
  Q ${w} ${h} ${w - 30} ${h}
  L 30 ${h}
  Q 0 ${h} 0 ${h - 30}
  Z
`;

export default function Hero() {
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const cardWidth = width - 32;

  const handleScrollEnd = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / cardWidth);
    setActiveIndex(index);
  };

  return (
    <View>
      <FlatList
        data={slides}
        style={{ width: cardWidth, alignSelf: "center", flexGrow: 0 }}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        renderItem={({ item }) => <HeroCards item={item} w={cardWidth} />}
      />

      <View className="flex-row justify-center items-center gap-2 mt-3">
        {slides.map((slide, index) => (
          <View
            key={slide.id}
            style={{
              width: index === activeIndex ? 20 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: index === activeIndex ? "#4A2210" : "#E0CBB8",
            }}
          />
        ))}
      </View>
    </View>
  );
}
