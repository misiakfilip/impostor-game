import { useFocusEffect } from "@react-navigation/native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BackHandler, FlatList, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import gong from "../assets/sounds/gong.mp3";
import clickSound from "../assets/sounds/klick.mp3";
import { globalStyles } from "../components/styles";
import type { Player } from "../components/types";
import { useSound } from "../hooks/useSound";

// importujemy wordsety z pliku JSON
import wordSetsJsonRaw from '../assets/words/wordsets_practical_en.json';

export default function LobbyScreen() {
  const { t } = useTranslation();
  const { players: playersParam } = useLocalSearchParams();
  const [players, setPlayers] = useState<Player[]>([]);
  const [newPlayer, setNewPlayer] = useState("");
  const [impostors, setImpostors] = useState(1);
  const [hints, setHints] = useState(false);
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [timerValue, setTimerValue] = useState(60);
  const router = useRouter();
  const { play: playClick } = useSound(clickSound);
  const { play: playGong } = useSound(gong);
  const wordSetsJson: Record<string, string[]> = wordSetsJsonRaw;
  const [selectedSet, setSelectedSet] = useState<string>(Object.keys(wordSetsJson)[0]);

  // Załaduj graczy z parametrów przy pierwszym renderze
  useEffect(() => {
    if (playersParam) {
      try {
        const parsed: Player[] = JSON.parse(playersParam as string);
        setPlayers(parsed);
      } catch {
        console.warn("Nie udało się sparsować graczy z parametrów");
      }
    }
  }, [playersParam]);

  useFocusEffect(() => {
    const onBackPress = () => true; // blokuje domyślne zachowanie
    const subscription = BackHandler.addEventListener("hardwareBackPress", onBackPress);
    return () => subscription.remove();
  });

  const addPlayer = () => {
    if (!newPlayer) return;
    setPlayers([...players, { id: players.length, name: newPlayer, score: 0 }]);
    setNewPlayer("");
  };

  const startGame = () => {
    if (players.length < 2) {
      alert("Dodaj przynajmniej 2 graczy!");
      return;
    }

    const words = wordSetsJson[selectedSet];

    router.push({
      pathname: "/roles",
      params: {
        players: JSON.stringify(players),
        wordset: JSON.stringify(words),
        impostors: impostors.toString(),
        hints: hints ? "1" : "0",
        timerEnabled: timerEnabled ? "1" : "0",
        timerValue: timerValue.toString(),
      },
    });
  };
  
  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <FlatList
        data={players}
        renderItem={({ item }) => (
          <View style={globalStyles.playerCard}>
            <Text style={{ fontSize: 18 }}>{item.name} (pkt: {item.score})</Text>
          </View>
        )}
        keyExtractor={(item) => item.id.toString()}
      />

      <TextInput
        style={globalStyles.input}
        placeholder={t("addPlayer")}
        value={newPlayer}
        onChangeText={setNewPlayer}
      />
      <TouchableOpacity style={globalStyles.button} onPress={() => { playClick(); addPlayer(); }}>
        <Text style={globalStyles.buttonText}>{t("addPlayer")}</Text>
      </TouchableOpacity>

      <Text style={globalStyles.label}>{t("wordSet")}:</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 10 }}>
        {Object.keys(wordSetsJson).map((set) => (
          <TouchableOpacity
            key={set}
            onPress={() => { playClick(); setSelectedSet(set); }}
            style={{ margin: 5 }}
          >
            <Text style={selectedSet === set ? globalStyles.selected : globalStyles.option}>{set}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={globalStyles.numberAdjustRow}>
        <TouchableOpacity style={globalStyles.numberButton} onPress={() => setImpostors(Math.max(1, impostors - 1))}>
          <Text style={globalStyles.numberText}>-</Text>
        </TouchableOpacity>
        <Text style={[globalStyles.label, { textAlign: "center", flex: 1 }]}>{t("impostors")} {impostors}</Text>
        <TouchableOpacity style={globalStyles.numberButton} onPress={() => { playClick(); setImpostors(Math.min(Math.max(1, players.length - 1), impostors + 1)) }}>
          <Text style={globalStyles.numberText}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={globalStyles.switchContainer}>
        <Text style={globalStyles.label}>{t("hints")}:</Text>
        <Switch value={hints} onValueChange={() => { playClick(); setHints(!hints); }} style={{ marginLeft: 8 }} />
      </View>

      <View style={globalStyles.switchContainer}>
        <Text style={globalStyles.label}>{t("timer")}:</Text>
        <Switch value={timerEnabled} onValueChange={() => { playClick(); setTimerEnabled(!timerEnabled); }} style={{ marginLeft: 8 }} />
      </View>

      {timerEnabled && (
        <TextInput
          style={globalStyles.input}
          keyboardType="numeric"
          value={timerValue.toString()}
          onChangeText={(val) => {
            const num = Number(val);
            setTimerValue(isNaN(num) || num < 10 ? 10 : num);
          }}
        />
      )}

      <TouchableOpacity style={[globalStyles.button, { backgroundColor: "#4caf50" }]} onPress={() => { playGong(); startGame(); }}>
        <Text style={globalStyles.buttonText}>{t("startGame")}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
