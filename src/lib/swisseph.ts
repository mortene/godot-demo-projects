import type { AngleData, HouseData, PlanetKey, PlanetPosition } from "@/lib/types";

const PLANETS: PlanetKey[] = [
  "sun",
  "moon",
  "mercury",
  "venus",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
  "pluto",
];

// Placeholder adapter:
// - Keep this file as the single integration point for Swiss Ephemeris.
// - Replace implementations with real calls to your selected package.

export async function getPlanetPositions(
  _utcIsoString: string,
  _lat: number,
  _lon: number,
): Promise<PlanetPosition[]> {
  return PLANETS.map((key, idx) => ({
    key,
    longitude: (idx * 31.17 + 12.5) % 360,
    latitude: 0,
    speed: 1,
    retrograde: false,
  }));
}

export async function getHousesAndAngles(
  _utcIsoString: string,
  _lat: number,
  _lon: number,
  _houseSystem: string = "P",
): Promise<{ houses: HouseData[]; angles: AngleData }> {
  const houses: HouseData[] = Array.from({ length: 12 }, (_, i) => ({
    number: i + 1,
    longitude: (i * 30 + 15) % 360,
  }));

  const angles: AngleData = {
    asc: 201.34,
    mc: 121.55,
  };

  return { houses, angles };
}
