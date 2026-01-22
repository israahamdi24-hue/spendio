import React from "react";
import { StyleSheet, Image } from "react-native";

export const AnimatedLogo = () => {
  return (
    <Image
      source={require("../assets/images/spendio.png")}
      style={styles.logo}
      resizeMode="contain"
    />
  );
};

const styles = StyleSheet.create({
  logo: {
    width: 220,
    height: 220,
  },
});
