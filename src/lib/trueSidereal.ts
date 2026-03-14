import { TRUE_SIDEREAL_SEGMENTS } from "@/data/trueSiderealBoundaries";
import type { SiderealSegment } from "@/lib/types";

export function normalize360(deg: number): number {
  const n = deg % 360;
  return n < 0 ? n + 360 : n;
}

export function isDegreeInSegment(deg: number, start: number, end: number): boolean {
  const d = normalize360(deg);
  const s = normalize360(start);
  const e = normalize360(end);

  if (s <= e) return d >= s && d < e;
  return d >= s || d < e; // wrap around 0°
}

export function segmentSpan(segment: SiderealSegment): number {
  const s = normalize360(segment.startDeg);
  const e = normalize360(segment.endDeg);
  return s <= e ? e - s : 360 - s + e;
}

export function offsetInSegment(deg: number, segment: SiderealSegment): number {
  const d = normalize360(deg);
  const s = normalize360(segment.startDeg);
  return d >= s ? d - s : 360 - s + d;
}

export function getTrueSiderealPlacement(longitude: number) {
  const seg = TRUE_SIDEREAL_SEGMENTS.find((s) =>
    isDegreeInSegment(longitude, s.startDeg, s.endDeg),
  );

  if (!seg) {
    throw new Error(`No true sidereal segment found for longitude ${longitude}`);
  }

  return {
    sign: seg.label,
    key: seg.key,
    degreeInSign: offsetInSegment(longitude, seg),
    span: segmentSpan(seg),
    glyph: seg.glyph,
  };
}
