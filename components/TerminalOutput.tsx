"use client";

import { useEffect, useRef, useState } from "react";
import { playKeystroke } from "@/lib/sound";

interface TerminalOutputProps {
  text: string;
}

export default function TerminalOutput({ text }: TerminalOutputProps) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);

    if (text.length === 0) {
      setDone(true);
      return;
    }

    let index = 0;
    const id = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      playKeystroke();
      if (index >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, 30);

    return () => clearInterval(id);
  }, [text]);

  const burstTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    if (done && displayed.length > 0) {
      setBurst(true);
      burstTimeout.current = setTimeout(() => setBurst(false), 400);
    }
    return () => {
      if (burstTimeout.current) clearTimeout(burstTimeout.current);
    };
  }, [done, displayed.length]);

  return (
    <div className="mt-6 rounded border border-neon-green/40 bg-black/60 p-4 shadow-glow-green">
      <p className="text-xs uppercase tracking-widest text-neon-cyan/70 mb-2">output_</p>
      <p
        data-text={displayed}
        className={`break-all text-lg sm:text-xl text-neon-green ${burst ? "glitch glitch-burst" : ""} ${
          !done ? "blink-cursor" : ""
        }`}
      >
        {displayed}
      </p>
    </div>
  );
}
