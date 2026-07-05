"use client";

import { useState } from "react";
import { encrypt } from "@/lib/caesar";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function AlphabetWheel() {
  const [shift, setShift] = useState(3);
  const shifted = encrypt(ALPHABET, shift);

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="flex flex-wrap justify-center gap-1 mb-2">
        {ALPHABET.split("").map((char, i) => (
          <span key={i} className="w-6 h-6 flex items-center justify-center text-neon-cyan/80 text-sm">
            {char}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-1 mb-6">
        {shifted.split("").map((char, i) => (
          <span
            key={i}
            className="w-6 h-6 flex items-center justify-center text-neon-green text-sm border-t border-neon-green/30"
          >
            {char}
          </span>
        ))}
      </div>
      <label htmlFor="demo-shift" className="block text-center text-xs uppercase tracking-widest text-neon-cyan/70 mb-2">
        shift = {shift}
      </label>
      <input
        id="demo-shift"
        type="range"
        min={0}
        max={25}
        value={shift}
        onChange={(e) => setShift(Number(e.target.value))}
        className="w-full accent-neon-green"
      />
    </div>
  );
}
