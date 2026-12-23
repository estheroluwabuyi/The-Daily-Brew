import { Pressable, Text, View, useWindowDimensions } from "react-native";
// import Svg, { Defs, ClipPath, Path, Image as SvgImage } from "react-native-svg";
import Svg, {
  Defs,
  ClipPath,
  Path,
  Rect,
  Image as SvgImage,
  LinearGradient,
  Stop,
} from "react-native-svg";

export default function Hero() {
  const { width } = useWindowDimensions();
  const w = width - 32; // 16px margin on each side
  const h = 220;

  const shape = `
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
    <View
      style={{
        width: w,
        height: h,
        alignSelf: "center",
        // filter: [{ brightness: 0.8 }],
      }}
    >
      <Svg width={w} height={h}>
        <Defs>
          <LinearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#4A2210" stopOpacity="0.98" />
            <Stop offset="0.4" stopColor="#4A2210" stopOpacity="0.8" />
            <Stop offset="0.75" stopColor="#4A2210" stopOpacity="0.1" />
            <Stop offset="1" stopColor="#4A2210" stopOpacity="0" />
          </LinearGradient>
          <ClipPath id="wave">
            <Path d={shape} />
          </ClipPath>
        </Defs>
        <SvgImage
          href={require("@/assets/images/carousel/img-1.png")}
          width={w}
          height={h}
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#wave)"
        />
        {/* <Rect
          width={w}
          height={h}
          fill="rgba(74, 37, 17, 0.35)"
          // fill="rgba(256, 256, 256, 0.1)"
          clipPath="url(#wave)"
        /> */}
        <Rect width={w} height={h} fill="url(#shade)" clipPath="url(#wave)" />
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
          Good Coffee.{"\n"}Better Vibes.
        </Text>

        <Text
          style={{
            fontFamily: "DMSReg",
            fontSize: 13,
            color: "#FBEEDD",
            marginTop: 6,
          }}
        >
          Freshly brewed, just for you.
        </Text>

        <Pressable
          className="self-start bg-[#EFC596] py-3.5 px-8 rounded-full mt-5"
          // style={{
          //   alignSelf: "flex-start",
          //   backgroundColor: "#EFC596",
          //   borderRadius: 999,
          //   paddingHorizontal: 20,
          //   paddingVertical: 10,
          //   marginTop: 14,
          // }}
        >
          <Text
            // style={{ fontFamily: "DMSSemiBold", color: "#4A2210" }}
            className="font-[DMSSemiBold]"
          >
            Order Now →
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
