import { buildAspects } from "@/lib/aspects";
import { geocodePlace } from "@/lib/geocode";
import { getHousesAndAngles, getPlanetPositions } from "@/lib/swisseph";
import { localBirthToUTCISOString } from "@/lib/timezone";
import { getTrueSiderealPlacement, normalize360 } from "@/lib/trueSidereal";
import type {
  ChartRequest,
  ChartResult,
  HouseData,
  PlanetPosition,
} from "@/lib/types";

function isDegreeWithinArc(deg: number, start: number, end: number): boolean {
  const d = normalize360(deg);
  const s = normalize360(start);
  const e = normalize360(end);
  if (s <= e) return d >= s && d < e;
  return d >= s || d < e;
}

function assignHouse(longitude: number, houses: HouseData[]): number {
  for (let i = 0; i < houses.length; i++) {
    const current = houses[i];
    const next = houses[(i + 1) % houses.length];
    if (isDegreeWithinArc(longitude, current.longitude, next.longitude)) {
      return current.number;
    }
  }
  return 12;
}

function enrichBodiesWithSystemData(
  bodies: PlanetPosition[],
  houses: HouseData[],
): PlanetPosition[] {
  return bodies.map((body) => {
    const placement = getTrueSiderealPlacement(body.longitude);
    return {
      ...body,
      house: assignHouse(body.longitude, houses),
      trueSiderealSign: placement.sign,
      degreeInSign: placement.degreeInSign,
    };
  });
}

export async function buildChart(input: ChartRequest): Promise<ChartResult> {
  const location = await geocodePlace(input.placeName);
  const utc = localBirthToUTCISOString(
    input.birthDate,
    input.birthTime,
    location.timezone,
  );

  const [rawBodies, houseData] = await Promise.all([
    getPlanetPositions(utc, location.lat, location.lon),
    getHousesAndAngles(utc, location.lat, location.lon, "P"),
  ]);

  const bodies = enrichBodiesWithSystemData(rawBodies, houseData.houses);
  const aspects = buildAspects(bodies);

  return {
    utc,
    location,
    angles: houseData.angles,
    houses: houseData.houses,
    bodies,
    aspects,
    system: {
      zodiac: "True Sidereal",
      houseSystem: "Placidus",
      includesOphiuchus: true,
    },
  };
}
