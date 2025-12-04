import { createContext, ReactNode, useContext, useState } from "react";

type SoundSettingsType = {
  soundEnabled: boolean;
  musicEnabled: boolean;
  toggleSound: () => void;
  toggleMusic: () => void;
};

const SoundSettingsContext = createContext<SoundSettingsType | undefined>(undefined);

export function SoundSettingsProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);

  const toggleSound = () => setSoundEnabled(prev => !prev);
  const toggleMusic = () => setMusicEnabled(prev => !prev);

  return (
    <SoundSettingsContext.Provider value={{ soundEnabled, musicEnabled, toggleSound, toggleMusic }}>
      {children}
    </SoundSettingsContext.Provider>
  );
}

export function useSoundSettings() {
  const context = useContext(SoundSettingsContext);
  if (!context) throw new Error("useSoundSettings must be used inside SoundSettingsProvider");
  return context;
}
