import { useTheme } from "@/contexts/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { View, Image, Pressable, Text } from "react-native";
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
            className="h-4 w-4 absolute top-0 right-0 rounded-full justify-center items-center"
            style={{ backgroundColor: theme.caramel }}
          >
            <Text
              style={{ color: theme.background }}
              className="text-[11px]  text-center"
            >
              3
            </Text>
          </View>
        </Pressable>
      </Link>
    </SafeAreaView>
  );
};

export default Navbar;
