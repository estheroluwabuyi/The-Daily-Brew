import { useTheme } from "@/contexts/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Navbar = () => {
  const { theme, colorScheme } = useTheme();

  return (
    <SafeAreaView
      style={{ backgroundColor: theme.background }}
      className={`${colorScheme === "dark" ? "py-2 pl-2 pr-5" : "px-5 py-2"} flex-row justify-between items-center`}
    >
      <Image
        source={
          colorScheme === "light"
            ? require("@/assets/images/logo/logo.png")
            : require("@/assets/images/logo/logo-darkmode.png")
        }
        resizeMode="contain"
        className="w-44 h-16"
      />

      <View>
        <Ionicons name="cart-outline" size={27} color={theme.text} />
      </View>
    </SafeAreaView>
  );
};

export default Navbar;
