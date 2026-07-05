"use client";

import { motion } from "framer-motion";
import GlitchText from "./GlitchText";
import AlphabetWheel from "./AlphabetWheel";

export default function HowItWorks() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-24"
    >
      <div className="max-w-2xl w-full rounded border border-neon-green/30 bg-black/70 backdrop-blur-sm p-8 sm:p-10 flex flex-col items-center gap-8">
        <GlitchText
          as="h2"
          text="HOW IT WORKS"
          className="text-2xl sm:text-3xl font-bold text-neon-green text-center"
        />
        <p className="text-center text-neon-green/70 leading-relaxed">
          A Caesar cipher shifts every letter forward (encrypt) or backward (decrypt) through the
          alphabet by a fixed number of positions. Shift the alphabet below to see how a message
          transforms — the top row is the original alphabet, the bottom row shows where each letter
          maps to at the current shift.
        </p>
        <AlphabetWheel />
      </div>
    </motion.section>
  );
}
