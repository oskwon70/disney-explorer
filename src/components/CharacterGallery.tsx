import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import type { Character } from "../types";
import { disneyApi } from "../services/disneyApi";
import { CharacterCard } from "./CharacterCard";

interface CharacterGalleryProps {
  onSelectCharacter: (character: Character) => void;
}

export const CharacterGallery = ({ onSelectCharacter }: CharacterGalleryProps) => {
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useQuery({
    queryKey: ["characters", page],
    queryFn: () => disneyApi.getCharacters(page),
    staleTime: 5 * 60 * 1000,
  });

  const handleCharacterClick = async (id: string) => {
    try {
      const character = await disneyApi.getCharacterById(id);
      onSelectCharacter(character);
    } catch (err) {
      console.error("Error fetching character details:", err);
    }
  };

  if (isLoading) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#0D1B4B",
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{
            width: "48px",
            height: "48px",
            border: "4px solid #FFD700",
            borderTop: "4px solid transparent",
            borderRadius: "50%",
          }}
        />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#0D1B4B",
      }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#f87171", marginBottom: "1rem" }}>Failed to load characters</p>
          <button
            onClick={() => setPage(1)}
            style={{
              padding: "0.5rem 1.5rem",
              backgroundColor: "#FFD700",
              color: "#0D1B4B",
              border: "none",
              borderRadius: "0.5rem",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const characters = data?.data || [];
  const totalPages = data?.info.totalPages || 1;

  return (
    <section style={{
      width: "100%",
      backgroundColor: "#0D1B4B",
      padding: "3rem 1rem",
    }}>
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
      }}>
        <h2 style={{
          fontSize: "2.25rem",
          fontWeight: "bold",
          color: "#FFD700",
          marginBottom: "3rem",
          textAlign: "center",
        }}>
          Character Gallery
        </h2>

        {/* Grid */}
        <motion.div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "1.5rem",
            marginBottom: "3rem",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {characters.map((character) => (
            <motion.div
              key={character._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <CharacterCard
                character={character}
                onClick={handleCharacterClick}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Pagination */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "1rem",
          flexWrap: "wrap",
        }}>
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            style={{
              padding: "0.5rem 1.5rem",
              backgroundColor: "#FFD700",
              color: "#0D1B4B",
              border: "none",
              borderRadius: "0.5rem",
              cursor: page === 1 ? "not-allowed" : "pointer",
              fontWeight: "600",
              opacity: page === 1 ? 0.5 : 1,
            }}
          >
            ← Previous
          </button>

          <div style={{
            color: "#E8F4FD",
          }}>
            Page {page} of {totalPages}
          </div>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            style={{
              padding: "0.5rem 1.5rem",
              backgroundColor: "#FFD700",
              color: "#0D1B4B",
              border: "none",
              borderRadius: "0.5rem",
              cursor: page === totalPages ? "not-allowed" : "pointer",
              fontWeight: "600",
              opacity: page === totalPages ? 0.5 : 1,
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
};
