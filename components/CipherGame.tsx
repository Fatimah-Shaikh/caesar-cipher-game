"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { encrypt, decrypt, type CipherMode } from "@/lib/caesar";
import { playConfirm } from "@/lib/sound";
import TerminalOutput from "./TerminalOutput";

const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function CipherGame() {
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState<CipherMode>("encrypt");
  const [shiftInput, setShiftInput] = useState("3");
  const [result, setResult] = useState<string | null>(null);
  const [submitCount, setSubmitCount] = useState(0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    playConfirm();
    const shift = Number(shiftInput);
    const output = mode === "encrypt" ? encrypt(message, shift) : decrypt(message, shift);
    setResult(output);
    setSubmitCount((c) => c + 1);
  }

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="min-h-screen flex items-center justify-center px-4 py-24"
    >
      <div className="w-full max-w-2xl rounded border border-neon-green/30 bg-black/70 backdrop-blur-sm p-6 sm:p-10">
        <motion.h2 variants={itemVariants} className="text-2xl sm:text-3xl font-bold text-neon-green mb-8 text-center">
          &gt; decrypt_terminal
        </motion.h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.div variants={itemVariants}>
            <label htmlFor="message" className="block text-sm uppercase tracking-widest text-neon-cyan mb-2">
              Type your message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="w-full rounded border border-neon-green/40 bg-black/60 p-3 text-neon-green placeholder:text-neon-green/30 focus:outline-none focus:ring-2 focus:ring-neon-green/60 focus:shadow-glow-green"
              placeholder="enter transmission..."
            />
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-3">
            <button
              type="button"
              onClick={() => setMode("encrypt")}
              className={`flex-1 rounded border px-4 py-2 uppercase tracking-widest transition-colors ${
                mode === "encrypt"
                  ? "border-neon-green bg-neon-green/10 text-neon-green shadow-glow-green"
                  : "border-neon-green/30 text-neon-green/50 hover:text-neon-green/80"
              }`}
            >
              Encrypt
            </button>
            <button
              type="button"
              onClick={() => setMode("decrypt")}
              className={`flex-1 rounded border px-4 py-2 uppercase tracking-widest transition-colors ${
                mode === "decrypt"
                  ? "border-neon-cyan bg-neon-cyan/10 text-neon-cyan shadow-glow-cyan"
                  : "border-neon-cyan/30 text-neon-cyan/50 hover:text-neon-cyan/80"
              }`}
            >
              Decrypt
            </button>
          </motion.div>

          <motion.div variants={itemVariants}>
            <label htmlFor="shift" className="block text-sm uppercase tracking-widest text-neon-cyan mb-2">
              Shift number
            </label>
            <input
              id="shift"
              type="number"
              value={shiftInput}
              onChange={(e) => setShiftInput(e.target.value)}
              className="w-full rounded border border-neon-green/40 bg-black/60 p-3 text-neon-green focus:outline-none focus:ring-2 focus:ring-neon-green/60"
            />
          </motion.div>

          <motion.button
            variants={itemVariants}
            type="submit"
            className="w-full rounded border border-neon-green bg-neon-green/10 py-3 font-bold uppercase tracking-widest text-neon-green shadow-glow-green transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Run cipher_
          </motion.button>
        </form>

        {result !== null && <TerminalOutput key={submitCount} text={result} />}
      </div>
    </motion.section>
  );
}
