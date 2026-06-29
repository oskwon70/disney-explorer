import { motion } from "framer-motion";
import type { Character } from "../types";

interface CharacterDetailProps {
  character: Character;
  onBack: () => void;
}

export const CharacterDetail = ({ character, onBack }: CharacterDetailProps) => {
  const imageUrl = character.imageUrl || "https://via.placeholder.com/400?text=No+Image";

  return (
    <motion.div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0D1B4B",
        padding: "3rem 1rem",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{
        maxWidth: "900px",
        margin: "0 auto",
      }}>
        {/* Back button */}
        <button
          onClick={onBack}
          style={{
            marginBottom: "2rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#FFD700",
            color: "#0D1B4B",
            border: "none",
            borderRadius: "0.5rem",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          ← Back to Gallery
        </button>

        {/* Character detail */}
        <motion.div
          style={{
            background: "linear-gradient(to bottom right, #0D1B4B, #0D1B4B)",
            border: "2px solid #FFD700",
            borderRadius: "0.5rem",
            overflow: "hidden",
          }}
          className="glow-effect"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            padding: "2rem",
          }}>
            {/* Image */}
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <img
                src={imageUrl}
                alt={character.name}
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: "380px",
                  objectFit: "contain",
                  borderRadius: "0.5rem",
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/400?text=Character";
                }}
              />
            </div>

            {/* Info */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}>
              <h1 style={{
                fontSize: "3rem",
                fontWeight: "bold",
                color: "#FFD700",
                marginBottom: "1.5rem",
              }}>
                {character.name}
              </h1>

              {/* Films */}
              {character.films && character.films.length > 0 && (
                <div style={{ marginBottom: "1.5rem" }}>
                  <h2 style={{
                    fontSize: "1.5rem",
                    fontWeight: "600",
                    color: "#FFD700",
                    marginBottom: "0.75rem",
                  }}>
                    Featured in
                  </h2>
                  <ul style={{ listStyle: "none", padding: 0 }}>
                    {character.films.map((film, idx) => (
                      <li key={idx} style={{
                        color: "#E8F4FD",
                        display: "flex",
                        alignItems: "flex-start",
                        marginBottom: "0.5rem",
                      }}>
                        <span style={{ color: "#FFD700", marginRight: "0.5rem" }}>✨</span>
                        <span>{film}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Allies */}
              {character.allies && character.allies.length > 0 && (
                <div style={{ marginBottom: "1.5rem" }}>
                  <h2 style={{
                    fontSize: "1.5rem",
                    fontWeight: "600",
                    color: "#FFD700",
                    marginBottom: "0.75rem",
                  }}>
                    Allies
                  </h2>
                  <div style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}>
                    {character.allies.slice(0, 5).map((ally, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: "0.25rem 0.75rem",
                          backgroundColor: "rgba(255, 215, 0, 0.2)",
                          color: "#E8F4FD",
                          borderRadius: "9999px",
                          fontSize: "0.875rem",
                          border: "1px solid #FFD700",
                        }}
                      >
                        {ally}
                      </span>
                    ))}
                    {character.allies.length > 5 && (
                      <span style={{
                        padding: "0.25rem 0.75rem",
                        color: "rgba(232, 244, 253, 0.6)",
                        fontSize: "0.875rem",
                      }}>
                        +{character.allies.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Enemies */}
              {character.enemies && character.enemies.length > 0 && (
                <div>
                  <h2 style={{
                    fontSize: "1.5rem",
                    fontWeight: "600",
                    color: "#FFD700",
                    marginBottom: "0.75rem",
                  }}>
                    Enemies
                  </h2>
                  <div style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}>
                    {character.enemies.slice(0, 5).map((enemy, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: "0.25rem 0.75rem",
                          backgroundColor: "rgba(239, 68, 68, 0.2)",
                          color: "rgb(254, 202, 202)",
                          borderRadius: "9999px",
                          fontSize: "0.875rem",
                          border: "1px solid rgb(239, 68, 68)",
                        }}
                      >
                        {enemy}
                      </span>
                    ))}
                    {character.enemies.length > 5 && (
                      <span style={{
                        padding: "0.25rem 0.75rem",
                        color: "rgba(232, 244, 253, 0.6)",
                        fontSize: "0.875rem",
                      }}>
                        +{character.enemies.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
