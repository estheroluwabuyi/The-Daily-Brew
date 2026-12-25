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

const HEIGHT = 220;

export default function HeroCards({ item, w }) {
  const shadeId = `shade-${item.id}`;
  const clipId = `wave-${item.id}`;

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

  return (
    <View style={{ width: w, height: HEIGHT }}>
      <Svg width={w} height={HEIGHT}>
        <Defs>
          <LinearGradient id={shadeId} x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#4A2210" stopOpacity="0.98" />
            <Stop offset="0.4" stopColor="#4A2210" stopOpacity="0.8" />
            <Stop offset="0.75" stopColor="#4A2210" stopOpacity="0.1" />
            <Stop offset="1" stopColor="#4A2210" stopOpacity="0" />
          </LinearGradient>
          <ClipPath id={clipId}>
            <Path d={getShape(w, HEIGHT)} />
          </ClipPath>
        </Defs>
        <SvgImage
          href={item.image}
          width={w}
          height={HEIGHT}
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
        <Rect
          width={w}
          height={HEIGHT}
          fill="rgba(255, 255, 255, 0.1)"
          clipPath={`url(#${clipId})`}
        />
        <Rect
          width={w}
          height={HEIGHT}
          fill={`url(#${shadeId})`}
          clipPath={`url(#${clipId})`}
        />
      </Svg>

      <View
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          justifyContent: "center",
          paddingLeft: 22,
          paddingTop: 16,
        }}
      >
        <Text
          style={{ fontFamily: "PlayFairBold", fontSize: 28, color: "#FBEEDD" }}
        >
          {item.title}
        </Text>

        <Text
          style={{
            fontFamily: "DMSReg",
            fontSize: 13,
            color: "#FBEEDD",
            marginTop: 6,
            maxWidth: "65%",
          }}
        >
          {item.subtitle}
        </Text>

        <Pressable className="self-start bg-[#EFC596] py-3.5 px-8 rounded-full mt-4">
          <Text className="font-[DMSSemiBold] text-[#4A2210]">
            {item.button}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
