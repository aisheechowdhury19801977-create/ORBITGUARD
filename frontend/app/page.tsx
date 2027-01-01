"use client";

import { useCallback, useEffect, useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_ORBITGUARD_API_URL ||
  "https://orbitguard-api-2rd5.onrender.com";

type Satellite = {
  OBJECT_NAME?: string;
  OBJECT_ID?: string;
  NORAD_CAT_ID?: number | string;
  INCLINATION?: number;
  ECCENTRICITY?: number;
  MEAN_MOTION?: number;
  EPOCH?: string;
  OBJECT_TYPE?: string;
  [key: string]: unknown;
};

type SatelliteResponse = {
  data?: Satellite[];
  data_source?: string;
  is_cached?: boolean;
  cache_saved_at?: string;
  cache_updated_at?: string;
  error?: string;
  details?: string;
};

function StatCard({ label, value, detail, icon }: {
  label: string;
  value: string;
  detail: string;
  icon: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium tracking-widest text-slate-400">{label}</p>
        <span className="text-xl text-cyan-400">{icon}</span>
      </div>
      <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-xs text-slate-500">{detail}</p>
    </div>
  );
}

function formatNumber(value: unknown, digits = 3) {
  return typeof value === "number" && Number.isFinite(value)
    ? value.toFixed(digits)
    : "—";
}

export default function Home() {
  const [satellites, setSatellites] = useState<Satellite[]>([]);
  const [dataSource, setDataSource] = useState("connecting");
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadSatellites = useCallback(async () => {
    try {
      setError(null);
      const response = await fetch(
        `${API_URL.endsWith("/") ? API_URL.slice(0, -1) : API_URL}/satellites?group=stations`,
        { cache: "no-store" }
      );
      if (!response.ok) {
        throw new Error(`Satellite API returned HTTP ${response.status}`);
      }
      const payload = (await response.json()) as SatelliteResponse;
      if (!Array.isArray(payload.data)) {
        throw new Error(payload.error || "The API did not return a satellite data array.");
      }
      setSatellites(payload.data);
      setDataSource(payload.data_source || (payload.is_cached ? "supabase_cache" : "api"));
      setLastUpdated(new Date().toISOString());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load satellite data.");
      setDataSource("offline");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSatellites();
    const timer = window.setInterval(() => void loadSatellites(), 5 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [loadSatellites]);

  const isCached = dataSource.toLowerCase().includes("cache");
  const isLive = !isCached && dataSource !== "offline" && dataSource !== "connecting";
  const systemLabel = isLive ? "LIVE DATA" : isCached ? "CACHED DATA" : error ? "OFFLINE" : "LOADING";

  return (
    <main className="min-h-screen bg-[#070d1a] text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-[#0b1324] p-6 md:block">
          <div className="mb-12">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-2xl text-cyan-400">◉</div>
              <div>
                <h1 className="text-xl font-bold tracking-wider">ORBITGUARD</h1>
                <p className="text-[10px] tracking-[0.2em] text-slate-500">SPACE INTELLIGENCE</p>
              </div>
            </div>
          </div>
          <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-slate-500">MAIN MENU</p>
          <nav className="space-y-2 text-sm">
            <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-4 py-3 text-cyan-300">◫ &nbsp; Overview</div>
            <div className="rounded-lg px-4 py-3 text-slate-400">◎ &nbsp; Orbit Tracking</div>
            <div className="rounded-lg px-4 py-3 text-slate-400">⌁ &nbsp; Collision Analysis</div>
            <div className="rounded-lg px-4 py-3 text-slate-400">♧ &nbsp; Risk Assessment</div>
            <div className="rounded-lg px-4 py-3 text-slate-400">◷ &nbsp; Alert Centre</div>
            <div className="rounded-lg px-4 py-3 text-slate-400">▤ &nbsp; History</div>
          </nav>
          <div className="mt-16 rounded-xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-xs font-semibold text-cyan-300">DATA CONNECTION</p>
            <p className="mt-3 text-sm text-slate-300">{systemLabel}</p>
            <p className="mt-1 break-words text-xs text-slate-500">{dataSource}</p>
            <div className="mt-4 h-1.5 rounded-full bg-slate-800">
              <div className={`h-1.5 rounded-full ${error ? "w-1/4 bg-rose-500" : loading ? "w-1/2 bg-amber-400" : "w-full bg-cyan-500"}`} />
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-5 py-5 md:px-8">
            <div>
              <p className="text-xs text-slate-500">SPACE SITUATIONAL AWARENESS</p>
              <h2 className="mt-1 text-xl font-semibold">Mission Overview</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full border px-3 py-1.5 text-xs ${error ? "border-rose-500/30 bg-rose-500/10 text-rose-300" : isCached ? "border-amber-500/30 bg-amber-500/10 text-amber-300" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"}`}>
                {loading ? "CONNECTING" : systemLabel}
              </span>
              <button onClick={() => void loadSatellites()} className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:border-cyan-400 hover:text-cyan-300">
                Refresh data
              </button>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800">A</div>
            </div>
          </header>

          <div className="space-y-7 p-5 md:p-8">
            <div>
              <p className="text-sm text-cyan-400">INTELLIGENT SPACE MONITORING</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
                Protecting the <span className="text-cyan-400">Orbital Environment.</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                Monitor orbital objects, inspect orbital elements and prepare for close-approach analysis.
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-4 text-sm text-rose-200">
                <p className="font-semibold">Satellite data connection failed</p>
                <p className="mt-1 text-xs text-rose-200/80">{error}</p>
                <p className="mt-2 text-xs text-slate-400">Check the Render API and its CORS settings, then retry.</p>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard label="OBJECTS TRACKED" value={loading ? "…" : String(satellites.length).padStart(2, "0")} detail="Records returned by satellite API" icon="◎" />
              <StatCard label="CLOSE APPROACHES" value="—" detail="Collision analysis not connected" icon="⌁" />
              <StatCard label="HIGH RISK EVENTS" value="—" detail="No live risk assessment available" icon="△" />
              <StatCard label="SYSTEM STATUS" value={systemLabel} detail={isCached ? "Using persistent cached data" : isLive ? "Satellite API connected" : "Waiting for satellite API"} icon="◈" />
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
              <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0b1324]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 p-5">
                  <div>
                    <h3 className="font-semibold">Orbital Visualisation</h3>
                    <p className="mt-1 text-xs text-slate-500">Conceptual Earth and satellite view</p>
                  </div>
                  <span className="rounded-md bg-slate-800 px-3 py-1 text-xs text-slate-400">3D VIEW · PREVIEW</span>
                </div>
                <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#122747_0%,#0b1324_65%)]">
                  <div className="absolute h-64 w-64 rounded-full border border-cyan-500/20" />
                  <div className="absolute h-80 w-80 rounded-full border border-dashed border-cyan-500/20" />
                  <div className="absolute h-[390px] w-[390px] rotate-45 rounded-full border border-blue-400/20" />
                  <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-cyan-300/40 bg-gradient-to-br from-blue-500 via-cyan-700 to-blue-950 shadow-[0_0_65px_rgba(34,211,238,0.25)]">
                    <span className="text-5xl">🌍</span>
                  </div>
                  <span className="absolute left-[18%] top-[25%] h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_15px_#67e8f9]" />
                  <span className="absolute right-[20%] top-[30%] h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_15px_#fcd34d]" />
                  <span className="absolute bottom-[20%] right-[30%] h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_15px_#93c5fd]" />
                  <div className="absolute bottom-4 left-4 text-[10px] tracking-widest text-slate-500">CONCEPTUAL DISPLAY · NOT TO SCALE</div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#0b1324] p-5">
                <h3 className="font-semibold">Risk Assessment</h3>
                <p className="mt-1 text-xs text-slate-500">Awaiting collision-analysis integration</p>
                <div className="mt-7 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
                  <p className="text-xs font-semibold text-amber-300">NOT YET AVAILABLE</p>
                  <p className="mt-2 text-xs leading-5 text-slate-400">
                    Risk counts and collision probabilities are intentionally not fabricated. They will appear when the encounter-analysis engine is connected.
                  </p>
                </div>
                <div className="mt-5 text-xs text-slate-500">
                  Satellite catalogue data does not by itself establish a collision risk.
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0b1324]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 p-5">
                <div>
                  <h3 className="font-semibold">Tracked Orbital Objects</h3>
                  <p className="mt-1 text-xs text-slate-500">Actual records returned by the ORBITGUARD satellite API</p>
                </div>
                <span className="text-xs text-slate-500">{satellites.length} records</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="bg-slate-900/70 text-xs text-slate-500">
                    <tr>
                      <th className="px-5 py-4">OBJECT NAME</th>
                      <th className="px-5 py-4">NORAD ID</th>
                      <th className="px-5 py-4">INCLINATION</th>
                      <th className="px-5 py-4">ECCENTRICITY</th>
                      <th className="px-5 py-4">EPOCH (UTC)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && (
                      <tr><td colSpan={5} className="px-5 py-8 text-center text-slate-400">Loading satellite records…</td></tr>
                    )}
                    {!loading && satellites.length === 0 && (
                      <tr><td colSpan={5} className="px-5 py-8 text-center text-slate-400">No satellite records are currently available.</td></tr>
                    )}
                    {satellites.map((satellite, index) => (
                      <tr key={String(satellite.NORAD_CAT_ID ?? satellite.OBJECT_ID ?? index)} className="border-t border-slate-800">
                        <td className="px-5 py-4 font-medium text-slate-200">{satellite.OBJECT_NAME || "Unknown object"}</td>
                        <td className="px-5 py-4 text-slate-400">{satellite.NORAD_CAT_ID ?? satellite.OBJECT_ID ?? "—"}</td>
                        <td className="px-5 py-4 text-slate-400">{formatNumber(satellite.INCLINATION)}°</td>
                        <td className="px-5 py-4 text-slate-400">{formatNumber(satellite.ECCENTRICITY, 7)}</td>
                        <td className="px-5 py-4 text-slate-400">{satellite.EPOCH ? new Date(satellite.EPOCH).toLocaleString() : "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-slate-800 px-5 py-3 text-xs text-slate-500">
                {lastUpdated ? `Last successful fetch: ${new Date(lastUpdated).toLocaleString()}` : "Waiting for first successful fetch"}
                {isCached ? " · Data served from persistent cache" : ""}
              </div>
            </div>

            <footer className="border-t border-slate-800 pt-5 text-center text-xs text-slate-600">
              ORBITGUARD · Intelligent Space Debris Monitoring and Collision Alert System
              <p className="mt-2">Student prototype · Satellite catalogue data connected · Collision predictions require further validation</p>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
