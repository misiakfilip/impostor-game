import { useFocusEffect } from "@react-navigation/native";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Animated, BackHandler, Button, FlatList, Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import clap from "../assets/sounds/clap.mp3";
import fanfare from "../assets/sounds/fanfara.mp3";
import clickSound from "../assets/sounds/klick.mp3";
import suprise from "../assets/sounds/suprise.mp3";
import wah from "../assets/sounds/wah-wah.mp3";
import { globalStyles } from "../components/styles";
import type { Player } from "../components/types";
import { useSound } from "../hooks/useSound";
import { confirmBackToLobby } from "../utils/backHandler";

export default function VoteScreen() {
  const { players, wordset, impostors, impostorCount, word, hints, timerEnabled, timerValue } = useLocalSearchParams();
  const parsedPlayers: Player[] = players ? JSON.parse(players as string) : [];
  const impostorIds: number[] = impostors ? JSON.parse(impostors as string) : [];

  const [playersState, setPlayersState] = useState<Player[]>(parsedPlayers);
  const [votes, setVotes] = useState<Record<number, number>>({});
  const [winner, setWinner] = useState<string | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const [guessModal, setGuessModal] = useState(false);
  const [guessInput, setGuessInput] = useState("");
  const { play: playClick } = useSound(clickSound);
  const { play: playFanfare } = useSound(fanfare);
  const { play: playClap } = useSound(clap);
  const { play: playSuprise } = useSound(suprise);
  const { play: playWah } = useSound(wah);
  const { t, i18n } = useTranslation();

  useFocusEffect(() => {
    const onBackPress = () => {
      confirmBackToLobby(router, parsedPlayers);
      return true;
    };
    const subscription = BackHandler.addEventListener("hardwareBackPress", onBackPress);
    return () => subscription.remove();
  });

  // Oblicz zwycięzcę i aktualizuj punkty
  useEffect(() => {
    if (gameOver || playersState.length === 0) return;
    if (Object.keys(votes).length === playersState.length) {
      const counts: Record<number, number> = {};
      Object.values(votes).forEach((id) => (counts[id] = (counts[id] || 0) + 1));
      const mostVoted = Number(
        Object.keys(counts).reduce((a, b) => (counts[Number(a)] > counts[Number(b)] ? a : b))
      );

      if (impostorIds.includes(mostVoted)) {
        setWinner(`${t("playersWin")} 🎉`);
        playFanfare();
        setPlayersState(prev =>
          prev.map(p => ({
            ...p,
            score: impostorIds.includes(p.id) ? p.score : p.score + 1,
          }))
        );
      } else {
        setWinner(`${t("impostorWins")} 😈`);
        playClap();
        setPlayersState(prev =>
          prev.map(p => ({
            ...p,
            score: impostorIds.includes(p.id) ? p.score + 1 : p.score,
          }))
        );
      }
      setGameOver(true);
    }
  }, [votes, gameOver]);

  const handleVote = (voterId: number, suspectId: number, anim: Animated.Value) => {
    if (gameOver || votes[voterId] != null) return;
    Animated.timing(anim, {
      toValue: suspectId > voterId ? 150 : -150,
      duration: 400,
      useNativeDriver: true,
    }).start(() => setVotes((prev) => ({ ...prev, [voterId]: suspectId })));
  };

  const handleGuess = () => {
    const ok = guessInput.trim().toLowerCase() === String(word || "").toLowerCase();
    if (ok) {
      setWinner(`${t("impostor")} ${t("guessedWord")}! 😈`);
      playSuprise();
      setPlayersState(prev =>
        prev.map(p => ({
          ...p,
          score: impostorIds.includes(p.id) ? p.score + 1 : p.score,
        }))
      );
    } else {
      setWinner(`${t("impostorWrong")} 🎉`);
      playWah();
      setPlayersState(prev =>
        prev.map(p => ({
          ...p,
          score: impostorIds.includes(p.id) ? p.score : p.score + 1,
        }))
      );
    }
    setGameOver(true);
    setGuessModal(false);
    setGuessInput("");
  };

  const PlayerCard: React.FC<{ player: Player; index: number }> = ({ player, index }) => {
    const animCard = useRef(new Animated.Value(0)).current;
    const animButton = useRef(new Animated.Value(0)).current;
    const translateX = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.sequence([
        Animated.timing(animCard, { toValue: 1, duration: 400, delay: index * 80, useNativeDriver: true }),
        Animated.timing(animButton, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
    }, []);

    return (
      <Animated.View
        style={[
          globalStyles.card,
          votes[player.id] != null && { backgroundColor: "#eee" },
          {
            opacity: animCard,
            transform: [
              { scale: animCard.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) },
              { translateX },
            ],
          },
        ]}
      >
        <Text style={globalStyles.playerName}>{player.name} (pkt: {player.score})</Text>
        {votes[player.id] == null ? (
          <Animated.View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              marginTop: 8,
              opacity: animButton,
              transform: [{ translateY: animButton.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
            }}
          >
            {playersState
              .filter((p) => p.id !== player.id)
              .map((target) => (
                <TouchableOpacity
                  key={target.id}
                  style={globalStyles.voteButton}
                  onPress={() => { playClick(); handleVote(player.id, target.id, translateX); }}
                  disabled={gameOver}
                >
                  <Text>{target.name}</Text>
                </TouchableOpacity>
              ))}
          </Animated.View>
        ) : (
          <Text style={{ color: "gray" }}>{t("yourVote")}</Text>
        )}
      </Animated.View>
    );
  };

  const goNewRound = () => {
    router.push({
      pathname: "/roles",
      params: {
        players: JSON.stringify(playersState),
        wordset: wordset,
        word: String(word || ""),
        impostors: String(impostorCount || "1"),
        hints: String(hints || "0"),
        timerEnabled: String(timerEnabled || "0"),
        timerValue: String(timerValue || "60"),
      },
    });
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      {!gameOver && impostorIds.length === 1 && (
        <View style={{ marginBottom: 10 }}>
          <Button title={`${t("guessWord")}`} onPress={() => { playClick(); setGuessModal(true); }} />
        </View>
      )}

      <FlatList
        data={playersState}
        keyExtractor={(p) => p.id.toString()}
        renderItem={({ item, index }) => <PlayerCard player={item} index={index} />}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      <Modal visible={guessModal} transparent animationType="slide">
        <View style={globalStyles.modalBackground}>
          <View style={globalStyles.modalContent}>
            <Text>{`${t("submitPassword")}:`}</Text>
            <TextInput style={globalStyles.input} value={guessInput} onChangeText={setGuessInput} placeholder={t("password")} />
            <Button title={t("guess")} onPress={() => { playClick(); handleGuess(); }} />
            <Button title={t("cancel")} onPress={() => { playClick(); setGuessModal(false); }} />
          </View>
        </View>
      </Modal>

      {winner && (
        <View style={globalStyles.resultBox}>
          <Text style={globalStyles.winner}>{winner}</Text>
          <Button title={t("newRound")} onPress={() => { playClick(); goNewRound(); }} />
        </View>
      )}
    </SafeAreaView>
  );
}
