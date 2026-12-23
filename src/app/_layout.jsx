import "../../global.css";

import { useFonts } from "expo-font";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider } from "../contexts/ThemeContext";
import AppStatusBar from "../components/layout/AppStatusBar";
import TabLayout from "../components/layout/TabLayout";

import {
  PlayfairDisplay_600SemiBold,
  PlayfairDisplay_700Bold,
} from "@expo-google-fonts/playfair-display";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import Navbar from "@/components/layout/Navbar";
import { Stack } from "expo-router";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    PlayFairSemiBold: PlayfairDisplay_600SemiBold,
    PlayFairBold: PlayfairDisplay_700Bold,
    DMSReg: DMSans_400Regular,
    DMSMedium: DMSans_500Medium,
    DMSSemiBold: DMSans_600SemiBold,
    DMSBold: DMSans_700Bold,
  });

  if (!loaded && !error) return null;

  // return (
  //   <SafeAreaProvider>
  //     <ThemeProvider>
  //       <Navbar />
  //       <AppStatusBar />
  //       <TabLayout />
  //     </ThemeProvider>
  //   </SafeAreaProvider>
  // );
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppStatusBar />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="cart"
            options={{ headerShown: true, title: "Cart" }}
          />
        </Stack>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
