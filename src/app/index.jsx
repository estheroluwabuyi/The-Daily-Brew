import "../../global.css";
import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View className="bg-purple-400 p-5 flex-1  ">
      <Text className="font-[PlayFairSemiBold] text-4xl">Our Specials</Text>

      <Text className="font-[DMSReg]">Freshly brewed, just for you.</Text>

      <Text className="font-[DMSBold]">₦3,500</Text>
    </View>
  );
}
