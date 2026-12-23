import "../../global.css";

import { Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../contexts/ThemeContext";

export default function HomePage() {
  const { theme, colorScheme } = useTheme();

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
