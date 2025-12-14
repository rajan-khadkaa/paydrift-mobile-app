import React from "react";
import { View } from "react-native";
import { Line, Svg } from "react-native-svg";

interface DashlineProps {
  color?: string;
  styleCss?: string;
}

const Dashline = ({ color = "#eee", styleCss = "" }: DashlineProps) => {
  return (
    <View className={`${styleCss}`}>
      <Svg height="2" width="100%">
        <Line
          x1="0"
          y1="1"
          x2="110%"
          y2="1"
          stroke={color || "#eee"} // Fallback here too
          strokeWidth="2"
          strokeDasharray="4,4"
        />
      </Svg>
    </View>
  );
};

export default Dashline;
