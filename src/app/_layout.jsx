import { Stack } from "expo-router";
import { useFonts } from "expo-font";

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

export default function RootLayout() {
  const [loaded, error] = useFonts({
    PlayFairSemiBold: PlayfairDisplay_600SemiBold,
    PlayFairBold: PlayfairDisplay_700Bold,
    DMSReg: DMSans_400Regular,
    DMSMedium: DMSans_500Medium,
    DMSSemiBold: DMSans_600SemiBold,
    DMSBold: DMSans_700Bold,
  });

  if (!loaded && !error) {
    return null;
  }

  return <Stack />;
}
