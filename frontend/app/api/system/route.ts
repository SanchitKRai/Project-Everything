/** Server-only fixed-path proxy; no user-supplied upstream URL or document data. */
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type Status = { api: "up" | "down"; database: "up" | "down" | "unknown" };

export async function GET() {
  const result: Status = { api: "down", database: "unknown" };
  const base = process.env.CORTEX_API_URL ?? "http://127.0.0.1:8000";
  try {
    const live = await fetch(new URL("/healthz", base), {
      cache: "no-store", signal: AbortSignal.timeout(4000),
    });
    if (live.ok && (await live.json()).service === "cortex-api") {
      result.api = "up";
      const ready = await fetch(new URL("/readyz", base), {
        cache: "no-store", signal: AbortSignal.timeout(5000),
      });
      if (ready.ok && (await ready.json()).database === "up") result.database = "up";
      else result.database = "down";
    }
  } catch {
    // Do not return upstream exception, configuration or credentials.
  }
  return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
}
