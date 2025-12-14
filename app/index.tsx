import { router } from "expo-router";
import { useEffect } from "react";
import { Image, Text, View } from "react-native";

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/(tabs)/home");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 justify-center items-center">
      <Image
        className="size-40"
        source={require("../assets/images/icon.png")}
      />
      <Text className="font-bold text-center text-6xl">Paydrift</Text>
    </View>
  );
}
