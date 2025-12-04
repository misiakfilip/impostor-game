import { Router } from "expo-router";
import { Alert } from "react-native";
import type { Player } from "../components/types";

export const confirmBackToLobby = (router: Router, players?: Player[]) => {
  Alert.alert(
    "Przerwać grę?",
    "Czy na pewno chcesz przerwać grę i wrócić do Lobby?",
    [
      { text: "Anuluj", style: "cancel" },
      { text: "Tak", onPress: () =>  router.replace({
            pathname: "/LobbyScreen",
            params: { players: JSON.stringify(players || []) }
          }) }
    ]
  );
};
