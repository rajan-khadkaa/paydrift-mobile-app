// import { Image } from "expo-image";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// import { HelloWave } from "@/components/hello-wave";
// import ParallaxScrollView from "@/components/parallax-scroll-view";
// import { ThemedText } from "@/components/themed-text";
// import { ThemedView } from "@/components/themed-view";
// import { Link } from "expo-router";

const Home = () => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <View className="flex-1 justify-center items-center screen-bg">
        <View className="card-css">
          <Text>Hello</Text>
        </View>
        <Text className="text-green-500 text-lg">Hello from home screen.</Text>
      </View>
    </SafeAreaView>
  );
};

export default Home;
