import "../../global.css";

import { Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { Colors } from "../constants/theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomePage() {
  const { colorScheme } = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <SafeAreaView
      style={{ backgroundColor: theme.background }}
      className="flex-1 p-5"
    >
      <Text
        style={{ color: theme.text, fontFamily: "PlayFairBold" }}
        className="text-4xl"
      >
        Good Coffee. Better Vibes.
      </Text>

      <Text style={{ color: theme.textSecondary }}>
        Freshly brewed, just for you.
      </Text>

      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
    </SafeAreaView>
  );
}

{
  /* <ion-icon name="person-sharp"></ion-icon>; */
}
