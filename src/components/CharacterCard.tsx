import { motion } from "framer-motion";
import type { Character } from "../types";

interface CharacterCardProps {
  character: Character;
  onClick: (id: string) => void;
}

export const CharacterCard = ({ character, onClick }: CharacterCardProps) => {
  const imageUrl = character.imageUrl || "https://via.placeholder.com/200?text=No+Image";

  return (
    <motion.div
      className="card-hover"
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <button
        onClick={() => onClick(character._id)}
        style={{
          width: "100%",
          height: "100%",
          textAlign: "left",
          border: "none",
          background: "none",
          cursor: "pointer",
          outline: "none",
        }}
      >
        <div style={{
          backgroundColor: "#0D1B4B",
          border: "2px solid #FFD700",
          borderRadius: "0.5rem",
          overflow: "hidden",
        }} className="glow-effect">
          {/* Image */}
          <div style={{
            position: "relative",
            width: "100%",
            height: "200px",
            background: "linear-gradient(to bottom right, rgba(255, 215, 0, 0.1), #0D1B4B)",
            overflow: "hidden",
          }}>
            <img
              src={imageUrl}
              alt={character.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLImageElement).style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLImageElement).style.transform = "scale(1)";
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://via.placeholder.com/200?text=Character";
              }}
            />
          </div>

          {/* Content */}
          <div style={{ padding: "1rem" }}>
            <h3 style={{
              fontSize: "1.125rem",
              fontWeight: "bold",
              color: "#FFD700",
              marginBottom: "0.5rem",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}>
              {character.name}
            </h3>

            {character.films && character.films.length > 0 && (
              <div style={{ fontSize: "0.875rem", color: "#E8F4FD" }}>
                <p style={{ fontWeight: "600", marginBottom: "0.25rem" }}>Featured in:</p>
                <p style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  fontSize: "0.75rem",
                  color: "rgba(232, 244, 253, 0.5)",
                }}>
                  {character.films.slice(0, 2).join(", ")}
                  {character.films.length > 2 && ` +${character.films.length - 2} more`}
                </p>
              </div>
            )}
          </div>
        </div>
      </button>
    </motion.div>
  );
};
