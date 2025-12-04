import { Audio } from "expo-av";
import { useEffect, useRef } from "react";
import bgMusic from "../assets/sounds/music/156e.wav";
import { useSoundSettings } from "../utils/SoundSettingsContext";

export function useBackgroundMusic() {
  const { musicEnabled } = useSoundSettings();
  const soundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    async function playMusic() {
      if (!musicEnabled) {
        if (soundRef.current) {
          await soundRef.current.stopAsync();
        }
        return;
      }

      if (!soundRef.current) {
        const { sound } = await Audio.Sound.createAsync(bgMusic, { isLooping: true, volume: 0.3 });
        soundRef.current = sound;
        await sound.playAsync();
      } else {
        await soundRef.current.playAsync();
      }
    }

    playMusic();

    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, [musicEnabled]);
}
