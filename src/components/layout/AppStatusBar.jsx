import { StatusBar } from "expo-status-bar";
import { useTheme } from "../../contexts/ThemeContext";

export default function AppStatusBar() {
  const { colorScheme } = useTheme();

  return <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />;
}
