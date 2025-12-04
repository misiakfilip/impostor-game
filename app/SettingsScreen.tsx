import React from "react";
import { useTranslation } from "react-i18next";
import { Linking, ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import clickSound from "../assets/sounds/klick.mp3";
import { globalStyles } from "../components/styles";
import { useSound } from "../hooks/useSound";
import { useSoundSettings } from "../utils/SoundSettingsContext";

export default function SettingsScreen() {
  const { t, i18n } = useTranslation();
  const { soundEnabled, musicEnabled, toggleSound, toggleMusic } = useSoundSettings();
  const { play: playClick } = useSound(clickSound);

  const openLink = (url: string) => {
    Linking.openURL(url).catch(err => console.error("Failed to open URL:", err));
  };

  const sendEmail = (email: string) => {
    Linking.openURL(`mailto:${email}`).catch(err => console.error("Failed to open email:", err));
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Dźwięk i muzyka */}
        <View style={globalStyles.switchContainer}>
          <Text style={globalStyles.label}>{t("music")}:</Text>
          <Switch value={musicEnabled} onValueChange={toggleMusic} />
        </View>
        <View style={globalStyles.switchContainer}>
          <Text style={globalStyles.label}>{t("sound")}:</Text>
          <Switch value={soundEnabled} onValueChange={toggleSound} />
        </View>

        {/* Linki i informacje */}
        <TouchableOpacity
          style={globalStyles.button}
          onPress={() => openLink("https://play.google.com/store/apps/details?id=YOUR_APP_ID")}
        >
          <Text style={globalStyles.buttonText}>{t("rateApp")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={globalStyles.button}
          onPress={() => openLink("https://yourdomain.com/privacy")}
        >
          <Text style={globalStyles.buttonText}>{t("privacy")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={globalStyles.button}
          onPress={() => openLink("https://yourdomain.com/terms")}
        >
          <Text style={globalStyles.buttonText}>{t("termsOfUse")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={globalStyles.button}
          onPress={() => sendEmail("feedback@yourdomain.com")}
        >
          <Text style={globalStyles.buttonText}>{t("feedback")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={globalStyles.button}
          onPress={() => openLink("https://yourdomain.com/invite")}
        >
          <Text style={globalStyles.buttonText}>{t("inviteFriends")}</Text>
        </TouchableOpacity>

        {/* Wybór języka */}
        <Text style={[globalStyles.label, { marginTop: 20 }]}>{t("language")}:</Text>
        <View style={{ flexDirection: "row", marginTop: 10 }}>
          <TouchableOpacity
            style={[globalStyles.numberButton, { marginRight: 10 }]}
            onPress={() => { i18n.changeLanguage("en"); playClick(); }}
          >
            <Text style={globalStyles.numberText}>EN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={globalStyles.numberButton}
            onPress={() => { i18n.changeLanguage("pl"); playClick(); }}
          >
            <Text style={globalStyles.numberText}>PL</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
