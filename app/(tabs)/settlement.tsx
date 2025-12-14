import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Settlement = () => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <View className="flex-1 border-2 border-red-500 justify-center items-center screen-bg">
        <View
          style={{ backgroundColor: "#fff", width: 150, height: 100 }}
        ></View>
        <Text style={{ color: "black", fontSize: 20 }}>
          Hello from settlements screen.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Settlement;
