import type { SiderealSegment } from "@/lib/types";

// EKSEMPELVERDIER.
// Disse må erstattes med grensene du faktisk vil bruke.
export const TRUE_SIDEREAL_SEGMENTS: SiderealSegment[] = [
  { key: "pisces", label: "Pisces", startDeg: 351, endDeg: 29, glyph: "♓" },
  { key: "aries", label: "Aries", startDeg: 29, endDeg: 53, glyph: "♈" },
  { key: "taurus", label: "Taurus", startDeg: 53, endDeg: 90, glyph: "♉" },
  { key: "gemini", label: "Gemini", startDeg: 90, endDeg: 118, glyph: "♊" },
  { key: "cancer", label: "Cancer", startDeg: 118, endDeg: 141, glyph: "♋" },
  { key: "leo", label: "Leo", startDeg: 141, endDeg: 173, glyph: "♌" },
  { key: "virgo", label: "Virgo", startDeg: 173, endDeg: 219, glyph: "♍" },
  { key: "libra", label: "Libra", startDeg: 219, endDeg: 241, glyph: "♎" },
  { key: "scorpius", label: "Scorpius", startDeg: 241, endDeg: 248, glyph: "♏" },
  { key: "ophiuchus", label: "Ophiuchus", startDeg: 248, endDeg: 267, glyph: "⛎" },
  {
    key: "sagittarius",
    label: "Sagittarius",
    startDeg: 267,
    endDeg: 299,
    glyph: "♐",
  },
  {
    key: "capricornus",
    label: "Capricornus",
    startDeg: 299,
    endDeg: 327,
    glyph: "♑",
  },
  {
    key: "aquarius",
    label: "Aquarius",
    startDeg: 327,
    endDeg: 351,
    glyph: "♒",
  },
];
