import { motion } from "framer-motion";

export const HeroBanner = () => {
  // Starfield animation
  const stars = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: 3 + Math.random() * 2,
    delay: Math.random() * 0.5,
  }));

  return (
    <section style={{
      position: "relative",
      width: "100%",
      height: "400px",
      backgroundColor: "#0D1B4B",
      overflow: "hidden",
    }}>
      {/* Starfield background */}
      <div style={{ position: "absolute", inset: 0 }}>
        {stars.map((star) => (
          <motion.div
            key={star.id}
            style={{
              position: "absolute",
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: "4px",
              height: "4px",
              backgroundColor: "#FFD700",
              borderRadius: "50%",
            }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div style={{
        position: "relative",
        zIndex: 10,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 1rem",
      }}>
        <motion.h1
          style={{
            fontSize: "3.5rem",
            fontWeight: "bold",
            color: "#FFD700",
            marginBottom: "1rem",
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          ✨ Disney Classics ✨
        </motion.h1>

        <motion.p
          style={{
            color: "#E8F4FD",
            fontSize: "1.125rem",
            maxWidth: "800px",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Explore the enchanted world of Disney Classic animated films and their magical characters
        </motion.p>
      </div>

      {/* Gradient overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to top, #0D1B4B, transparent)",
        opacity: 0.5,
      }} />
    </section>
  );
};
