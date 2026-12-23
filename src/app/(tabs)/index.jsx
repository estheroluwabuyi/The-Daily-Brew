import { Text, View } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import Hero from "@/components/home/Hero";

export default function HomePage() {
  const { theme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.background }} className="flex-1 px-5">
      <Hero />
      {/* <Text
        style={{ color: theme.text, fontFamily: "PlayFairBold" }}
        className="text-4xl"
      >
        Good Coffee. Better Vibes.
      </Text>

      <Text style={{ color: theme.textSecondary }}>
        Freshly brewed, just for you.
      </Text> */}
    </View>
  );
}

{
  /* <ion-icon name="person-sharp"></ion-icon>; */
}
