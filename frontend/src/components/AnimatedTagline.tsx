import React, { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  View,
  Text,
  Easing,
  Dimensions,
  Platform,
} from "react-native";
import { COLORS } from "../styles/colors";

interface AnimatedTaglineProps {
  text: string;
  variant?: "primary" | "secondary" | "gradient";
  size?: "small" | "medium" | "large";
  align?: "left" | "center" | "right";
  animationType?: "pulse" | "wave" | "glow" | "fade";
  speed?: "slow" | "normal" | "fast";
}

export const AnimatedTagline: React.FC<AnimatedTaglineProps> = ({
  text,
  variant = "primary",
  size = "medium",
  align = "center",
  animationType = "glow",
  speed = "normal",
}) => {
  const opacityAnim = useRef(new Animated.Value(0.8)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  const { width } = Dimensions.get("window");

  // Configurations dynamiques
  const speedConfig = {
    slow: { duration: 2000, shimmerDuration: 3000 },
    normal: { duration: 1500, shimmerDuration: 2000 },
    fast: { duration: 800, shimmerDuration: 1500 },
  };

  const sizeConfig = {
    small: { fontSize: 14, lineHeight: 20, letterSpacing: 0.3 },
    medium: { fontSize: 16, lineHeight: 24, letterSpacing: 0.5 },
    large: { fontSize: 18, lineHeight: 28, letterSpacing: 0.8 },
  };

  const variantConfig = {
    primary: {
      color: COLORS.grayDark,
      fontWeight: "500" as const,
    },
    secondary: {
      color: COLORS.pinkMedium,
      fontWeight: "600" as const,
    },
    gradient: {
      color: COLORS.white,
      fontWeight: "600" as const,
    },
  };

  useEffect(() => {
    const startAnimations = () => {
      switch (animationType) {
        case "pulse":
          Animated.loop(
            Animated.sequence([
              Animated.parallel([
                Animated.timing(opacityAnim, {
                  toValue: 1,
                  duration: speedConfig[speed].duration,
                  easing: Easing.bezier(0.4, 0, 0.2, 1),
                  useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                  toValue: 1.02,
                  duration: speedConfig[speed].duration,
                  useNativeDriver: true,
                }),
              ]),
              Animated.parallel([
                Animated.timing(opacityAnim, {
                  toValue: 0.85,
                  duration: speedConfig[speed].duration,
                  easing: Easing.bezier(0.4, 0, 0.2, 1),
                  useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                  toValue: 1,
                  duration: speedConfig[speed].duration,
                  useNativeDriver: true,
                }),
              ]),
            ])
          ).start();
          break;

        case "wave":
          Animated.loop(
            Animated.sequence([
              Animated.timing(translateYAnim, {
                toValue: -2,
                duration: speedConfig[speed].duration,
                easing: Easing.sin,
                useNativeDriver: true,
              }),
              Animated.timing(translateYAnim, {
                toValue: 2,
                duration: speedConfig[speed].duration,
                easing: Easing.sin,
                useNativeDriver: true,
              }),
              Animated.timing(translateYAnim, {
                toValue: 0,
                duration: speedConfig[speed].duration,
                easing: Easing.sin,
                useNativeDriver: true,
              }),
            ])
          ).start();
          break;

        case "glow":
          Animated.loop(
            Animated.sequence([
              Animated.timing(opacityAnim, {
                toValue: 1,
                duration: speedConfig[speed].duration,
                easing: Easing.bezier(0.4, 0, 0.2, 1),
                useNativeDriver: true,
              }),
              Animated.timing(opacityAnim, {
                toValue: 0.7,
                duration: speedConfig[speed].duration,
                easing: Easing.bezier(0.4, 0, 0.2, 1),
                useNativeDriver: true,
              }),
            ])
          ).start();
          break;

        case "fade":
          Animated.loop(
            Animated.sequence([
              Animated.timing(opacityAnim, {
                toValue: 0.4,
                duration: speedConfig[speed].duration,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
              }),
              Animated.timing(opacityAnim, {
                toValue: 1,
                duration: speedConfig[speed].duration,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
              }),
            ])
          ).start();
          break;
      }

      // Effet shimmer pour le variant gradient
      if (variant === "gradient") {
        Animated.loop(
          Animated.timing(shimmerAnim, {
            toValue: 1,
            duration: speedConfig[speed].shimmerDuration,
            easing: Easing.linear,
            useNativeDriver: true,
          })
        ).start();
      }
    };

    startAnimations();

    return () => {
      opacityAnim.stopAnimation();
      scaleAnim.stopAnimation();
      translateYAnim.stopAnimation();
      shimmerAnim.stopAnimation();
    };
  }, [animationType, speed, variant]);

  // Configuration du gradient shimmer
  const shimmerTranslate = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width],
  });

  // Styles dynamiques
  const animatedStyle = {
    opacity: opacityAnim,
    transform:
      animationType === "pulse"
        ? [{ scale: scaleAnim }]
        : animationType === "wave"
        ? [{ translateY: translateYAnim }]
        : [],
  };

  const textStyle = [
    styles.baseText,
    sizeConfig[size],
    variantConfig[variant],
    { textAlign: align },
  ];

  const renderContent = () => {
    if (variant === "gradient") {
      return (
        <View style={[styles.gradientContainer, { backgroundColor: COLORS.pinkMedium }]}>
          <Animated.View
            style={[
              styles.shimmerOverlay,
              {
                transform: [{ translateX: shimmerTranslate }],
              },
            ]}
          />
          <View style={styles.gradient}>
            <Text style={textStyle}>{text}</Text>
          </View>
        </View>
      );
    }

    return <Text style={textStyle}>{text}</Text>;
  };

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {renderContent()}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  baseText: {
    fontFamily: Platform.select({
      ios: "System",
      android: "Roboto",
      default: "sans-serif",
    }),
    textAlign: "center",
    ...Platform.select({
      ios: {
        fontWeight: "600",
      },
      android: {
        fontFamily: "Roboto-Medium",
      },
    }),
  },
  gradientContainer: {
    overflow: "hidden",
    borderRadius: 8,
  },
  gradient: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  shimmerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    zIndex: 1,
  },
});
