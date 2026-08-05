/**
 * Derives a 3-letter "airport code" from a company name, e.g.
 * "BoldVoice" -> "BOL", "Runway" -> "RUN", "Y Combinator" -> "YCO".
 * Falls back gracefully for very short or unusual names.
 */
export function companyCode(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9\s]/g, "").trim();
  if (!cleaned) return "???";

  const words = cleaned.split(/\s+/).filter(Boolean);

  if (words.length >= 3) {
    return words
      .slice(0, 3)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  }

  if (words.length === 2) {
    const [a, b] = words;
    return (a.slice(0, 2) + b[0]).toUpperCase().slice(0, 3);
  }

  return words[0]
    .slice(0, 3)
    .toUpperCase()
    .padEnd(3, words[0][0] || "X");
}
