import { View } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import Hero from "@/components/home/hero/Hero";

export default function HomePage() {
  const { theme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.background }} className="flex-1 px-5">
      <Hero />
    </View>
  );
}

{
  /* <ion-icon name="person-sharp"></ion-icon>; */
}
