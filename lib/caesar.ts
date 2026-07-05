export type CipherMode = "encrypt" | "decrypt";

function normalizeShift(shift: number): number {
  const n = Number.isFinite(shift) ? Math.trunc(shift) : 0;
  return ((n % 26) + 26) % 26;
}

export function shiftChar(char: string, amount: number): string {
  const code = char.charCodeAt(0);
  const shift = ((amount % 26) + 26) % 26;

  if (code >= 65 && code <= 90) {
    return String.fromCharCode(((code - 65 + shift) % 26) + 65);
  }
  if (code >= 97 && code <= 122) {
    return String.fromCharCode(((code - 97 + shift) % 26) + 97);
  }
  return char;
}

export function caesarCipher(text: string, shift: number, mode: CipherMode): string {
  const normalized = normalizeShift(shift);
  const amount = mode === "encrypt" ? normalized : -normalized;
  return text
    .split("")
    .map((c) => shiftChar(c, amount))
    .join("");
}

export function encrypt(text: string, shift: number): string {
  return caesarCipher(text, shift, "encrypt");
}

export function decrypt(text: string, shift: number): string {
  return caesarCipher(text, shift, "decrypt");
}
