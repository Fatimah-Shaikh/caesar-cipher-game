interface GlitchTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "span";
  className?: string;
  burst?: boolean;
}

export default function GlitchText({ text, as = "span", className = "", burst = false }: GlitchTextProps) {
  const Tag = as;
  return (
    <Tag
      className={`glitch ${burst ? "glitch-burst" : ""} ${className}`}
      data-text={text}
    >
      {text}
    </Tag>
  );
}
