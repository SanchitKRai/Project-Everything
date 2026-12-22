"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type System = { api: "up" | "down"; database: "up" | "down" | "unknown" };
type HealthState = "up" | "down" | "unknown" | "checking";

function StatusCard({ title, description, status }: { title: string; description: string; status: HealthState }) {
  const label = { up: "Operational", down: "Unavailable", unknown: "Unknown", checking: "Checking" }[status];
  const color = status === "up" ? "bg-emerald-100 text-emerald-800" : status === "down" ? "bg-rose-100 text-rose-800" : "bg-slate-100 text-slate-700";
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-lg">{title}</h2>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{label}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}

export default function Home() {
  const [health, setHealth] = useState<System | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const active = useRef<AbortController | null>(null);
  const checkHealth = useCallback(async () => {
    active.current?.abort();
    const controller = new AbortController();
    active.current = controller;
    setLoading(true);
    setError(false);
    try {
      const response = await fetch("/api/system", { cache: "no-store", signal: controller.signal });
      if (!response.ok) throw new Error("status unavailable");
      const value: System = await response.json();
      if (!controller.signal.aborted) setHealth(value);
    } catch {
      if (!controller.signal.aborted) { setError(true); setHealth(null); }
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);
  useEffect(() => {
    void checkHealth();
    return () => active.current?.abort();
  }, [checkHealth]);

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-xl bg-[#183449] font-bold text-white">C</span>
            <div><div className="text-lg font-bold tracking-tight">Cortex</div><div className="text-xs text-slate-500">Clinical protocol compiler</div></div>
          </div>
          <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">Foundation · v0.1</span>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">System status</h1>
            <p className="mt-3 max-w-xl text-slate-600">Verify the services before we enable protocol ingestion.</p>
          </div>
          <button className="rounded-lg bg-[#183449] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#244d62] disabled:opacity-60" disabled={loading} onClick={() => void checkHealth()}>{loading ? "Checking…" : "Refresh status"}</button>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2" aria-live="polite">
          <StatusCard title="Compiler API" description="FastAPI liveness check." status={loading ? "checking" : health?.api ?? "unknown"} />
          <StatusCard title="PostgreSQL" description="Readiness probe from the backend service." status={loading ? "checking" : health?.database ?? "unknown"} />
        </div>
        {error && <p role="alert" className="mt-4 text-sm text-rose-800">The status request failed. Refresh to retry.</p>}
        <section className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-6">
          <h2 className="font-semibold text-teal-950">Protocol processing is not enabled</h2>
          <p className="mt-2 text-sm leading-6 text-teal-900">External AI egress is disabled. Upload, extraction and review will be introduced only after the security and data contracts are implemented. Do not submit patient data or confidential protocols.</p>
        </section>
        <footer className="mt-10 border-t border-slate-200 pt-5 text-xs text-slate-500">Research and hackathon prototype · Not for clinical use.</footer>
      </main>
    </div>
  );
}
