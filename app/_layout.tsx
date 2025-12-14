import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "../global.css";

import { brandColors } from "@/constants/colors";
import { MenuProvider } from "react-native-popup-menu";

// export const unstable_settings = {
//   anchor: "(tabs)",
// };

export default function RootLayout() {
  // const colorScheme = useColorScheme();

  return (
    <MenuProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} /> */}
      </Stack>

      {/* For top notification bar so it does not dissolve in app background color and stands out with brand color instead */}
      <StatusBar style="light" backgroundColor={brandColors.brand} />
    </MenuProvider>
  );
}
