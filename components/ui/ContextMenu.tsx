import { brandColors } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import {
  Menu,
  MenuOption,
  MenuOptions,
  MenuTrigger,
} from "react-native-popup-menu";

interface menuProps {
  menu1Text: string;
  menu1Icon?: any;
  menu1IconSize?: number;
  menu1Event: () => void;
  menu2Text: string;
  menu2Icon?: any;
  menu2IconSize?: number;
  menu2Event: () => void;
}

const ContextMenu = ({
  menu1Text,
  menu2Text,
  menu1Icon,
  menu2Icon,
  menu1IconSize,
  menu2IconSize,
  menu1Event,
  menu2Event,
}: menuProps) => {
  return (
    <Menu>
      <MenuTrigger>
        <Ionicons
          name="ellipsis-vertical"
          size={20}
          color={brandColors.white}
        />
      </MenuTrigger>
      <MenuOptions
        optionsContainerStyle={{
          paddingHorizontal: 10,
          paddingVertical: 8,
          width: "auto",
          borderRadius: 3,
          marginTop: 24,
          marginLeft: -6,
        }}
      >
        <MenuOption onSelect={menu1Event}>
          <View className="flex-row gap-2 mr-8">
            {menu1Icon && (
              <Ionicons
                name={menu1Icon}
                size={menu1IconSize || 18}
                color={brandColors.grey}
              />
            )}
            <Text className="text-start">{menu1Text}</Text>
          </View>
        </MenuOption>
        <View className="w-full h-[0.06rem] my-1 bg-zinc-200" />
        <MenuOption onSelect={menu2Event}>
          <View className="flex-row gap-2 mr-8">
            {menu2Icon && (
              <Ionicons
                name={menu2Icon}
                size={menu2IconSize || 18}
                color={brandColors.grey}
              />
            )}
            <Text className="text-start">{menu2Text}</Text>
          </View>
        </MenuOption>
      </MenuOptions>
    </Menu>
  );
};

export default ContextMenu;
