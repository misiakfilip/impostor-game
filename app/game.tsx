import { useFocusEffect } from "@react-navigation/native";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Animated, BackHandler, Button, Text, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import clickSound from "../assets/sounds/klick.mp3";
import { globalStyles } from "../components/styles"; // ścieżka zależy od lokalizacji pliku
import type { Player } from "../components/types";
import { useSound } from "../hooks/useSound";
import { confirmBackToLobby } from "../utils/backHandler";

export default function GameScreen() {
  const { players, wordset, impostors, impostorCount, word, hints, timerEnabled, timerValue } = useLocalSearchParams();
  const parsedPlayers: Player[] = players ? JSON.parse(players as string) : [];
  const maxTime = Number(timerValue) || 120;
  const [timeLeft, setTimeLeft] = useState(maxTime);
  const [running, setRunning] = useState(timerEnabled === "1");
  const colorAnim = useRef(new Animated.Value(0)).current;
  const { play } = useSound(clickSound);
  const { t, i18n } = useTranslation();

    useFocusEffect(() => {
      const onBackPress = () => {
        confirmBackToLobby(router, parsedPlayers);
        return true; // blokuje domyślne zachowanie
      };
  
      const subscription = BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => subscription.remove();
    });

  // animacja koloru licznika
  useEffect(() => {
    Animated.timing(colorAnim, {
      toValue: 1 - timeLeft / maxTime,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [timeLeft]);

  // odliczanie
  useEffect(() => {
    if (timerEnabled !== "1") return; // timer wyłączony — nic nie rób
    if (!running || timeLeft <= 0) return;
    const id = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [running, timeLeft, timerEnabled]);

  // po czasie automatycznie do głosowania
  useEffect(() => {
    if (timerEnabled === "1" && timeLeft === 0) {
      goToVote();
    }
  }, [timeLeft, timerEnabled]);

  const timerColor = colorAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["green", "orange", "red"],
  });

  const goToVote = () => {
    router.push({
      pathname: "/vote",
      params: {
        players: String(players || "[]"),
        impostors: String(impostors || "[]"),
        impostorCount: String(impostorCount || "1"),
        wordset: wordset,
        word: String(word || ""),
        hints: String(hints || "0"),
        timerEnabled: String(timerEnabled || "0"),
        timerValue: String(timerValue || "60"), // przekazujemy dalej aby „Nowa runda” mogła zachować ustawienia
      },
    });
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <Text style={globalStyles.header}>{t("gameOngoing")}</Text>
      <Text style={globalStyles.desc}>{t("gameDescriptionLong")}</Text>

      {timerEnabled === "1" ? (
        <View style={globalStyles.timerBox}>
          <Animated.Text style={[globalStyles.timer, { color: timerColor }]}>{timeLeft}s</Animated.Text>
          <View style={{ flexDirection: "row", gap: 8, marginTop: 10 }}>
            <Button title={running ? "⏸ Pauza" : "▶ Start"} onPress={() => setRunning((r) => !r)} />
            <Button title="🔄 Reset" onPress={() => setTimeLeft(maxTime)} />
          </View>
        </View>
      ) : (
        <Text style={{ marginVertical: 16, fontStyle: "italic" }}>{t("timerDisabled")}</Text>
      )}

      <Button title={t("goToVote")} onPress={() => { play(); goToVote(); }} />
    </SafeAreaView>
  );
}
