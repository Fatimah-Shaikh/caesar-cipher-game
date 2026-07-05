"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TITLE = "CAESAR CIPHER";

function generateDigitTexture(): string {
  const canvas = document.createElement("canvas");
  canvas.width = 160;
  canvas.height = 80;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = "#001a06";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = "16px monospace";
  const cols = Math.ceil(canvas.width / 12);
  const rows = Math.ceil(canvas.height / 16);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const digit = Math.floor(Math.random() * 10).toString();
      const brightness = Math.random();
      ctx.fillStyle = brightness > 0.7 ? "#9fffb0" : brightness > 0.35 ? "#39ff14" : "#0f7a0a";
      ctx.fillText(digit, col * 12, row * 16 + 12);
    }
  }

  return canvas.toDataURL("image/png");
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export default function HeroTitle() {
  const [texture, setTexture] = useState<string>("");

  useEffect(() => {
    setTexture(generateDigitTexture());
    const id = setInterval(() => setTexture(generateDigitTexture()), 900);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <motion.h1
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="number-fill-text text-3xl sm:text-6xl md:text-8xl font-bold leading-tight tracking-wide sm:tracking-widest select-none"
        style={
          texture
            ? {
                backgroundImage: `url(${texture})`,
              }
            : undefined
        }
      >
        {TITLE.split("").map((char, i) => (
          <motion.span key={i} variants={letterVariants} className="inline-block">
            {char === " " ? " " : char}
          </motion.span>
        ))}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-6 text-neon-cyan/80 text-sm sm:text-base tracking-[0.3em] uppercase"
      >
        &gt; scroll to begin transmission_
      </motion.p>
    </section>
  );
}
