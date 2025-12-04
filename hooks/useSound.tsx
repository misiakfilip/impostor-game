import { Audio } from "expo-av";
import { useEffect, useState } from "react";

export function useSound(soundFile: any) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    return () => {
      if (sound) sound.unloadAsync();
    };
  }, [sound]);

  async function play() {
    try {
      if (!sound) {
        const { sound: newSound } = await Audio.Sound.createAsync(soundFile);
        setSound(newSound);
        await newSound.playAsync();
        setIsLoaded(true);
      } else {
        if (isLoaded) await sound.replayAsync();
        else {
          await sound.loadAsync(soundFile);
          setIsLoaded(true);
          await sound.playAsync();
        }
      }
    } catch (e) {
      console.warn("Sound play error:", e);
    }
  }

  return { play };
}
