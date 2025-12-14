import { brandColors } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface typeBtn {
  text?: string;
  btnStyle?: string;
  txtStyle?: string;
  icon?: any;
  iconPosition?: "left" | "right";
  onPressEvent: () => void;
}

const PrimaryBtn = ({
  text,
  btnStyle,
  txtStyle,
  icon,
  iconPosition,
  onPressEvent,
}: typeBtn) => {
  return (
    <TouchableOpacity
      onPress={onPressEvent}
      className={`${btnStyle || ""} ${text ? "py-3 px-7" : "p-4"} flex-row items-center justify-center gap-2 rounded-full bg-[#2a6cff] text-white`}
    >
      {icon && iconPosition === "left" && (
        <Ionicons name={icon} size={text ? 22 : 25} color={brandColors.white} />
      )}
      {text && (
        <Text
          className={`${txtStyle || ""} text-white text-center text-lg font-semibold`}
        >
          {text}
        </Text>
      )}
      {icon && iconPosition === "right" && (
        <Ionicons name={icon} size={text ? 22 : 25} color={brandColors.white} />
      )}
    </TouchableOpacity>
  );
};

const SecondaryBtn = ({
  text,
  btnStyle,
  txtStyle,
  icon,
  iconPosition,
  onPressEvent,
}: typeBtn) => {
  return (
    <TouchableOpacity
      onPress={onPressEvent}
      className={`${btnStyle || ""} ${text ? "py-3 px-4" : "p-4"} flex-row items-center justify-center gap-2 rounded-full bg-[#b3cff9] brand-txt`}
    >
      {icon && iconPosition === "left" && (
        <Ionicons name={icon} size={text ? 22 : 25} color={brandColors.brand} />
      )}
      {text && (
        <Text
          className={`${txtStyle || ""} brand-txt text-center text-lg font-semibold`}
        >
          {text}
        </Text>
      )}
      {icon && iconPosition === "right" && (
        <Ionicons name={icon} size={text ? 22 : 25} color={brandColors.brand} />
      )}
    </TouchableOpacity>
  );
};
const WhiteBtn = ({
  text,
  btnStyle,
  txtStyle,
  icon,
  iconPosition,
  onPressEvent,
}: typeBtn) => {
  return (
    <TouchableOpacity
      onPress={onPressEvent}
      className={`${btnStyle || ""} ${text ? "py-3 px-4" : "p-4"} flex-row items-center justify-center gap-2 rounded-full bg-white`}
    >
      {icon && iconPosition === "left" && (
        <Ionicons name={icon} size={text ? 22 : 25} color={brandColors.brand} />
      )}
      {text && (
        <Text
          className={`${txtStyle || ""} brand-txt text-center text-lg font-semibold`}
        >
          {text}
        </Text>
      )}
      {icon && iconPosition === "right" && (
        <Ionicons name={icon} size={text ? 22 : 25} color={brandColors.brand} />
      )}
    </TouchableOpacity>
  );
};

const OutlineBrandBtn = ({
  text,
  btnStyle,
  txtStyle,
  icon,
  iconPosition,
  onPressEvent,
}: typeBtn) => {
  return (
    <TouchableOpacity
      onPress={onPressEvent}
      className={`${btnStyle || ""} ${text ? "py-3 px-4" : "p-4"} flex-row items-center justify-center gap-2 rounded-full border-[1.3px] brand-bdr`}
    >
      {icon && iconPosition === "left" && (
        <Ionicons name={icon} size={text ? 22 : 25} color={brandColors.brand} />
      )}
      {text && (
        <Text
          className={`${txtStyle || ""} brand-txt text-center text-lg font-semibold`}
        >
          {text}
        </Text>
      )}
      {icon && iconPosition === "right" && (
        <Ionicons name={icon} size={text ? 22 : 25} color={brandColors.brand} />
      )}
    </TouchableOpacity>
  );
};

const OutlineBtn = ({
  text,
  btnStyle,
  txtStyle,
  icon,
  iconPosition,
  onPressEvent,
}: typeBtn) => {
  return (
    <TouchableOpacity
      onPress={onPressEvent}
      className={`${btnStyle || ""} ${text ? "py-3 px-4" : "p-4"} flex-row items-center justify-center gap-2 rounded-full border-[1.3px] border-gray-400`}
    >
      {icon && iconPosition === "left" && (
        <Ionicons name={icon} size={text ? 22 : 25} color={brandColors.grey} />
      )}
      {text && (
        <Text
          className={`${txtStyle || ""} dark-grey-txt text-center text-lg font-semibold`}
        >
          {text}
        </Text>
      )}
      {icon && iconPosition === "right" && (
        <Ionicons name={icon} size={text ? 22 : 25} color={brandColors.grey} />
      )}
    </TouchableOpacity>
  );
};

export { OutlineBrandBtn, OutlineBtn, PrimaryBtn, SecondaryBtn, WhiteBtn };
