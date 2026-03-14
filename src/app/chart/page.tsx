"use client";

import { ChartWheel } from "@/components/ChartWheel";
import { PlanetTable } from "@/components/PlanetTable";
import type { ChartResult } from "@/lib/types";
import { useState } from "react";

export default function ChartPage() {
  const [chart, setChart] = useState<ChartResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    try {
      const res = await fetch("/api/chart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birthDate: formData.get("birthDate"),
          birthTime: formData.get("birthTime"),
          placeName: formData.get("placeName"),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to build chart");
      setChart(data);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      alert(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: 24, maxWidth: 980, margin: "0 auto" }}>
      <h1>True Sidereal Chart</h1>

      <form
        action={onSubmit}
        style={{ display: "grid", gap: 12, maxWidth: 420, marginBottom: 24 }}
      >
        <input name="birthDate" type="date" required />
        <input name="birthTime" type="time" required />
        <input name="placeName" type="text" placeholder="Oslo, Norway" required />
        <button type="submit" disabled={loading}>
          {loading ? "Calculating..." : "Generate chart"}
        </button>
      </form>

      {chart && (
        <>
          <p>
            {chart.location.displayName} · UTC: {chart.utc}
          </p>
          <PlanetTable bodies={chart.bodies} />
          <ChartWheel chart={chart} />
        </>
      )}
    </main>
  );
}
