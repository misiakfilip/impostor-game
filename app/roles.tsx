import { useFocusEffect } from "@react-navigation/native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Animated, BackHandler, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import clickSound from "../assets/sounds/klick.mp3";
import swooshSound from "../assets/sounds/swoosh.mp3";
import { globalStyles } from "../components/styles"; // ścieżka zależy od lokalizacji pliku
import type { Player } from "../components/types";
import { useSound } from "../hooks/useSound";
import { confirmBackToLobby } from "../utils/backHandler";

export default function RolesScreen() {
  const { players, wordset, impostors, hints, timerEnabled, timerValue } = useLocalSearchParams();
  const parsedPlayers: Player[] = players ? JSON.parse(players as string) : [];
  const totalImpostors = Math.max(1, Math.min(Number(impostors || 1), Math.max(0, parsedPlayers.length - 1)));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [flipAnim] = useState(new Animated.Value(0));
  const { play: playClick } = useSound(clickSound);
  const { play: playSwoosh } = useSound(swooshSound);
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const wordsetList = JSON.parse(wordset as string);
  
  const word = useMemo(() => {
    const index = Math.floor(Math.random() * wordsetList.length);
    return wordsetList[index];
  }, [wordset]);

    useFocusEffect(() => {
      const onBackPress = () => {
        confirmBackToLobby(router, parsedPlayers);
        return true; // blokuje domyślne zachowanie
      };
  
      const subscription = BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => subscription.remove();
    });

  // losuj impostorów TYLKO raz (stabilne między renderami)
  const impostorIds = useMemo(
    () => pickRandomImpostors(parsedPlayers.length, totalImpostors),
    [parsedPlayers.length, totalImpostors]
  );

  const currentPlayer = parsedPlayers[currentIndex];
  const isImpostor = currentPlayer ? impostorIds.includes(currentPlayer.id) : false;
  const hintWord = useMemo(() => (hints === "1" ? getRandomHint(word as string) : null), [hints, word]);

  const flipCard = () => {
    Animated.timing(flipAnim, {
      toValue: revealed ? 0 : 180,
      duration: 500,
      useNativeDriver: true,
    }).start(() => setRevealed(!revealed));
  };

  const handleNext = () => {
    if (currentIndex + 1 < parsedPlayers.length) {
      setCurrentIndex((i) => i + 1);
      setRevealed(false);
      flipAnim.setValue(0);
    } else {
      // po pokazaniu ról przechodzimy do ekranu gry (licznik/omówienie) — głosowanie jest osobno
      router.push({
        pathname: "/game",
        params: {
          players: JSON.stringify(parsedPlayers),
          impostors: JSON.stringify(impostorIds),
          impostorCount: String(totalImpostors),
          wordset: wordset,
          word: String(word || ""),
          hints: String(hints || "0"),
          timerEnabled: String(timerEnabled || "0"),
          timerValue: String(timerValue || "60"),
        },
      });
    }
  };

  const frontInterpolate = flipAnim.interpolate({ inputRange: [0, 180], outputRange: ["0deg", "180deg"] });
  const backInterpolate = flipAnim.interpolate({ inputRange: [0, 180], outputRange: ["180deg", "360deg"] });

  if (!currentPlayer) {
    return (
      <View style={globalStyles.container}>
        <Text>{t("noPlayers")}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.title}>{`${t("player")} ${currentPlayer.name}`}</Text>
      <TouchableOpacity onPress={() => { flipCard(); playSwoosh(); }} style={globalStyles.cardContainer}>
        <Animated.View style={[globalStyles.card, { transform: [{ rotateY: frontInterpolate }] }]}>
          {!revealed ? <Text style={globalStyles.cardText}>{t("clickToSeeRole")}</Text> : null}
        </Animated.View>
        {revealed && (
          <Animated.View style={[globalStyles.card, globalStyles.backCard, { transform: [{ rotateY: backInterpolate }] }]}>
            <Text style={[globalStyles.cardText, isImpostor ? globalStyles.impostor : globalStyles.word]}>
              {isImpostor ? "IMPOSTOR 😈" : `${t("yourWord")}: ${word}`}
            </Text>
            {isImpostor && hints === "1" && <Text style={globalStyles.hint}>{`${t("hint")}: ${hintWord}`}</Text>}
          </Animated.View>
        )}
      </TouchableOpacity>

      {revealed && (
        <TouchableOpacity onPress={() => { playClick(); handleNext(); }} style={globalStyles.nextButton}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>{currentIndex + 1 < parsedPlayers.length ? `${t("next")}` : `${t("startRound")}`}</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

// ===== Pomocnicze =====
function pickRandomImpostors(totalPlayers: number, impostorCount: number): number[] {
  const pool = Array.from({ length: totalPlayers }, (_, i) => i);
  // tasowanie Fisher–Yates
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.max(0, Math.min(impostorCount, Math.max(0, totalPlayers - 1))));
}

function getRandomHint(word: string): string {
  const options = ["Pizza", "Hamburger", "Lody", "Sushi"].filter((w) => w !== word);
  return options[Math.floor(Math.random() * options.length)];
}
