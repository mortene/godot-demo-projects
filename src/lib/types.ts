export type ChartRequest = {
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:mm
  placeName: string; // Oslo, Norway
};

export type ResolvedLocation = {
  lat: number;
  lon: number;
  timezone: string; // Europe/Oslo
  displayName: string;
};

export type PlanetKey =
  | "sun"
  | "moon"
  | "mercury"
  | "venus"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune"
  | "pluto";

export type PlanetPosition = {
  key: PlanetKey;
  longitude: number; // 0..360
  latitude: number;
  speed: number;
  retrograde: boolean;
  house?: number;
  trueSiderealSign?: string;
  degreeInSign?: number;
};

export type HouseData = {
  number: number;
  longitude: number; // cusp 0..360
};

export type AngleData = {
  asc: number;
  mc: number;
};

export type SiderealSegment = {
  key: string;
  label: string;
  startDeg: number; // 0..360
  endDeg: number; // 0..360
  glyph?: string;
};

export type Aspect = {
  a: PlanetKey;
  b: PlanetKey;
  angle: number;
  orb: number;
  type: "conjunction" | "sextile" | "square" | "trine" | "opposition";
};

export type ChartResult = {
  utc: string;
  location: ResolvedLocation;
  angles: AngleData;
  houses: HouseData[];
  bodies: PlanetPosition[];
  aspects: Aspect[];
  system: {
    zodiac: string;
    houseSystem: string;
    includesOphiuchus: boolean;
  };
};
