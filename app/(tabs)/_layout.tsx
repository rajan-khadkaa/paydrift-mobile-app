import { Tabs } from "expo-router";
import React from "react";

import { brandColors } from "@/constants/colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { FontAwesome6, Ionicons, Octicons } from "@expo/vector-icons";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: brandColors.background,
          height: 60,
          paddingVertical: 8,
          borderColor: "none",
          borderWidth: 0,
          // borderStyle: "none",
        },
        tabBarLabelStyle: {
          fontSize: 11,
        },
        tabBarActiveTintColor: brandColors.brand,
        // tabBarActiveBackgroundColor: "red",
        tabBarInactiveTintColor: brandColors.secondaryGrey,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Octicons name="home-fill" color={color} size={20} />
          ),
        }}
      />
      <Tabs.Screen
        name="group"
        options={{
          title: "Group",
          tabBarIcon: ({ color }) => (
            <Ionicons name="people" color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="settlement"
        options={{
          title: "Settlement",
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="money-check-dollar" color={color} size={20} />
          ),
        }}
      />
    </Tabs>
  );
}

// <Tabs
//   screenOptions={{
//     tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
//     headerShown: false,
//     tabBarButton: HapticTab,
//   }}>
//   <Tabs.Screen
//     name="index"
//     options={{
//       title: 'Home',
//       tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
//     }}
//   />
//   {/* <Tabs.Screen
//     name="explore"
//     options={{
//       title: 'Explore',
//       tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
//     }}
//   /> */}
// </Tabs>
