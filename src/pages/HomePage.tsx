import { useState } from "react";
import { HeroBanner, CharacterGallery } from "../components";
import type { Character } from "../types";
import { CharacterDetail } from "./CharacterDetail";

export const HomePage = () => {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  if (selectedCharacter) {
    return (
      <CharacterDetail character={selectedCharacter} onBack={() => setSelectedCharacter(null)} />
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0D1B4B" }}>
      <HeroBanner />
      <CharacterGallery onSelectCharacter={setSelectedCharacter} />
    </div>
  );
};
