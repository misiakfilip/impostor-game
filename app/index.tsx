import { useBackgroundMusic } from "@/hooks/music";
import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import clickSound from "../assets/sounds/klick.mp3";
import { globalStyles } from "../components/styles"; // ścieżka zależy od lokalizacji pliku
import { useSound } from "../hooks/useSound";

export default function Index() {
  const animValue = useRef(new Animated.Value(0)).current;
  const pulseValue = useRef(new Animated.Value(1)).current;
  const buttonBounce = useRef(new Animated.Value(0)).current;
  const { play } = useSound(clickSound);
  const { t, i18n } = useTranslation();
   useBackgroundMusic();

  // animacja tła (kolory przechodzą w pętli)
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animValue, { toValue: 1, duration: 5000, useNativeDriver: false }),
        Animated.timing(animValue, { toValue: 0, duration: 5000, useNativeDriver: false }),
      ])
    ).start();
  }, []);

  // pulsowanie tytułu
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseValue, { toValue: 1.05, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseValue, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  // animacja przycisku (lekki „bounce”)
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(buttonBounce, { toValue: -10, duration: 800, useNativeDriver: true }),
        Animated.timing(buttonBounce, { toValue: 0, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const bgColor = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["#FF6B6B", "#4BCFFA"],
  });

  return (
    <SafeAreaView style={globalStyles.container}>
      <Animated.View style={[{ ...StyleSheet.absoluteFillObject, backgroundColor: bgColor }]} />
      <View style={globalStyles.content}>
        <Animated.Text style={[globalStyles.title, { transform: [{ scale: pulseValue }] }]}>
          🎮 Impostor Party
        </Animated.Text>
        <Text style={globalStyles.subtitle}>{t("gameDescription")}</Text>
        <Animated.View style={{ transform: [{ translateY: buttonBounce }] }}>
          <TouchableOpacity style={globalStyles.startButton} onPress={() => { play(); router.push("/LobbyScreen"); }}>
            <Text style={globalStyles.startText}>{t("startGame")}</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}
