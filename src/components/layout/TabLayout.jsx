import { useTheme } from "@/contexts/ThemeContext";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function TabLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarLabelPosition: "below-icon",

        // tabBarStyle: {
        //   backgroundColor: theme.backgroundElement,
        //   height: 65,
        //   paddingTop: 8,
        //   paddingBottom: 8,

        //   borderTopLeftRadius: 24,
        //   borderTopRightRadius: 24,

        //   borderTopWidth: 0,
        //   elevation: 0,
        //   shadowOpacity: 0,
        // },
        tabBarLabel: ({ focused, color, children }) => (
          <View style={{ alignItems: "center" }}>
            <Text style={{ color, fontFamily: "DMSMedium", fontSize: 11 }}>
              {children}
            </Text>
            {/* <View
              style={{
                marginTop: 4,
                width: 20,
                height: 3,
                borderRadius: 2,
                backgroundColor: focused ? theme.accent : "transparent",
              }}
            /> */}
            <View
              style={{
                marginTop: 4,
                width: 20,
                height: 3,
                borderRadius: 2,
                backgroundColor: focused ? theme.accent : "transparent",
              }}
            />
          </View>
        ),
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarLabelStyle: {
          fontFamily: "DMSMedium",
          fontSize: 11,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "bag-handle" : "bag-handle-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "heart" : "heart-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
