import React, { useRef } from 'react';
import { Animated, Pressable, ViewStyle, StyleProp, Platform } from 'react-native';

interface HoverableCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  scaleAmount?: number;
}

export const HoverableCard = ({ children, style, scaleAmount = 1.02 }: HoverableCardProps) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handleHoverIn = () => {
    Animated.spring(scale, { toValue: scaleAmount, useNativeDriver: true }).start();
  };

  const handleHoverOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  };

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  };

  return (
    <Pressable
      {...Platform.select({
        web: {
          onHoverIn: handleHoverIn,
          onHoverOut: handleHoverOut,
        }
      })}
      onPressIn={handlePressIn}
      onPressOut={handleHoverOut}
      style={[{ flex: 1 }, style as any]} // Use the passed style
    >
      <Animated.View style={[{ transform: [{ scale }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

export const HoverableButton = ({ children, style, scaleAmount = 1.05 }: HoverableCardProps) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handleHoverIn = () => {
    Animated.spring(scale, { toValue: scaleAmount, useNativeDriver: true }).start();
  };

  const handleHoverOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  };

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  };

  return (
    <Pressable
      {...Platform.select({
        web: {
          onHoverIn: handleHoverIn,
          onHoverOut: handleHoverOut,
        }
      })}
      onPressIn={handlePressIn}
      onPressOut={handleHoverOut}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

