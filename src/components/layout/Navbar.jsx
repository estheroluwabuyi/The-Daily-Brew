import { useTheme } from "@/contexts/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { View, Text, Image, Pressable } from "react-native";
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
      <Link href="/cart" asChild>
        <Pressable
          className="relative"
          hitSlop={12}
          onPress={() => console.log("cart pressed")}
        >
          <Ionicons name="cart-outline" size={28} color={theme.text} />

          <View
            className="h-3.5 w-3.5 absolute top-0 right-0 rounded-full"
            style={{ backgroundColor: theme.caramel }}
          />
        </Pressable>
      </Link>
    </SafeAreaView>
  );
};

export default Navbar;
