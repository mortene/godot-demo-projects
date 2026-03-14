import type { ResolvedLocation } from "@/lib/types";

export async function geocodePlace(placeName: string): Promise<ResolvedLocation> {
  // Bytt ut med ekte provider:
  // Nominatim, Google Maps, Mapbox, GeoNames, eller lignende.
  if (placeName.toLowerCase().includes("oslo")) {
    return {
      lat: 59.9139,
      lon: 10.7522,
      timezone: "Europe/Oslo",
      displayName: "Oslo, Norway",
    };
  }

  throw new Error(`Could not geocode place: ${placeName}`);
}
