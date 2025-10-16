import React, { useEffect, useRef } from "react";
import { Animated, TextStyle } from "react-native";

interface AnimatedNumberProps {
  value: number;
  style?: TextStyle;
  formatter?: (value: number) => string;
}

export function AnimatedNumber({ value, style, formatter }: AnimatedNumberProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const displayValueRef = useRef(0);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [value]);

  animatedValue.addListener(({ value: newValue }) => {
    displayValueRef.current = newValue;
  });

  return (
    <Animated.Text style={style}>
      {formatter ? formatter(displayValueRef.current) : Math.round(displayValueRef.current)}
    </Animated.Text>
  );
}
