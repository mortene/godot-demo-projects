import type { Aspect, PlanetPosition } from "@/lib/types";

const ASPECTS = [
  { type: "conjunction", angle: 0, orb: 8 },
  { type: "sextile", angle: 60, orb: 4 },
  { type: "square", angle: 90, orb: 6 },
  { type: "trine", angle: 120, orb: 6 },
  { type: "opposition", angle: 180, orb: 8 },
] as const;

function angularDistance(a: number, b: number): number {
  const diff = Math.abs(a - b) % 360;
  return diff > 180 ? 360 - diff : diff;
}

export function buildAspects(bodies: PlanetPosition[]): Aspect[] {
  const result: Aspect[] = [];

  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      const a = bodies[i];
      const b = bodies[j];
      const dist = angularDistance(a.longitude, b.longitude);

      for (const aspect of ASPECTS) {
        const orb = Math.abs(dist - aspect.angle);
        if (orb <= aspect.orb) {
          result.push({
            a: a.key,
            b: b.key,
            angle: dist,
            orb,
            type: aspect.type,
          });
          break;
        }
      }
    }
  }

  return result.sort((x, y) => x.orb - y.orb);
}
