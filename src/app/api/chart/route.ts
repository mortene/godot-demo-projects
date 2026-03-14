import { buildChart } from "@/lib/chartBuilder";
import type { ChartRequest } from "@/lib/types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChartRequest;

    if (!body.birthDate || !body.birthTime || !body.placeName) {
      return NextResponse.json(
        { error: "birthDate, birthTime and placeName are required" },
        { status: 400 },
      );
    }

    const chart = await buildChart(body);
    return NextResponse.json(chart);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
