import "../../global.css";
import { Text, View } from "react-native";
import { useColorScheme } from "nativewind";
import { Colors } from "../constants/theme";

export default function HomePage() {
  const { colorScheme } = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <View style={{ backgroundColor: theme.background }} className="flex-1 p-5">
      <Text
        style={{ color: theme.text, fontFamily: "PlayFairBold" }}
        className="text-4xl"
      >
        Good Coffee. Better Vibes.
      </Text>

      <Text style={{ color: theme.textSecondary }}>
        Freshly brewed, just for you.
      </Text>
    </View>
  );
}
