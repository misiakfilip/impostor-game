import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter, useSegments } from "expo-router";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity } from "react-native";
import { colors } from "../components/styles";
import "../i18n";
import { confirmBackToLobby } from "../utils/backHandler";
import { SoundSettingsProvider } from "../utils/SoundSettingsContext";

export default function RootLayout() {
  const router = useRouter();
  const { t } = useTranslation();
  const segments = useSegments();
  const currentScreen = segments[segments.length - 1]; // ostatni segment = aktualny ekran

  const headerTitleComponent = (title: string) => (
    <Text style={{ 
      fontSize: 22, 
      fontWeight: "bold", 
      color: colors.accent, 
      textAlign: "center",
      textShadowColor: "#00ffff",
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 10,
    }}>
      {title}
    </Text>
  );

  return (
    <SoundSettingsProvider>
    <Stack
    
      screenOptions={{
        headerLeft: ({ canGoBack }) => {
          if (!canGoBack) return null;
          return (
            <TouchableOpacity
              style={{ marginLeft: 15 }}
              onPress={() => {
                if (currentScreen === "SettingsScreen") {
                  router.back(); // wracamy do poprzedniego ekranu
                } else {
                  confirmBackToLobby(router); // normalne zachowanie dla innych
                }
              }}
            >
              <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
            </TouchableOpacity>
          );
        },
        headerRight: () => (
          <TouchableOpacity
            style={{ marginRight: 15 }}
            onPress={() => {
              if (currentScreen !== "SettingsScreen") {
                router.push("/SettingsScreen");
              }
              else { router.back(); }
            }}
          >
            <Ionicons name="settings" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        ),
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.textPrimary,
        animation: "fade",
      }}
    >
      <Stack.Screen 
        name="index"         
        options={{
          headerTitle: () => headerTitleComponent(""),
        }} 
      />
      <Stack.Screen 
        name="LobbyScreen"         
        options={{
          headerTitle: () => headerTitleComponent(t("lobby")),
          headerTitleAlign: "center",
        }} 
      />
      <Stack.Screen
        name="roles"
        options={{
          headerTitle: () => headerTitleComponent(t("roles")),
            headerTitleAlign: "center",
        }}
      />
      <Stack.Screen
        name="game"
        options={{
          headerTitle: () => headerTitleComponent(t("game")),
            headerTitleAlign: "center",
        }}
      />
      <Stack.Screen
        name="vote"
        options={{
          headerTitle: () => headerTitleComponent(t("vote")),
            headerTitleAlign: "center",
          headerBackVisible: false,
        }}
      />
      <Stack.Screen
        name="SettingsScreen"
        options={{
          headerTitle: () => headerTitleComponent(t("settings")),
            headerTitleAlign: "center",
        }}
      />
    </Stack>
    </SoundSettingsProvider>
  );
}
