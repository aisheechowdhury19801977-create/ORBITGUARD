
const satellites = [
  { name: "ISS (ZARYA)", id: "25544", altitude: "420 km", status: "MONITORING", color: "emerald" },
  { name: "NOAA 19", id: "33591", altitude: "870 km", status: "STABLE", color: "blue" },
  { name: "DEBRIS OBJECT 1", id: "48210", altitude: "760 km", status: "REVIEW", color: "amber" },
];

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

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070d1a] text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-[#0b1324] p-6 md:block">
          <div className="mb-12">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-2xl text-cyan-400">
                ◉
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-wider">ORBITGUARD</h1>
                <p className="text-[10px] tracking-[0.2em] text-slate-500">SPACE INTELLIGENCE</p>
              </div>
            </div>
          </div>

          <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-slate-500">MAIN MENU</p>
          <nav className="space-y-2 text-sm">
            <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-4 py-3 text-cyan-300">
              ◫ &nbsp; Overview
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-400">◎ &nbsp; Orbit Tracking</div>
            <div className="rounded-lg px-4 py-3 text-slate-400">⌁ &nbsp; Collision Analysis</div>
            <div className="rounded-lg px-4 py-3 text-slate-400">♧ &nbsp; Risk Assessment</div>
            <div className="rounded-lg px-4 py-3 text-slate-400">◷ &nbsp; Alert Centre</div>
            <div className="rounded-lg px-4 py-3 text-slate-400">▤ &nbsp; History</div>
          </nav>

          <div className="mt-16 rounded-xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-xs font-semibold text-cyan-300">SYSTEM STATUS</p>
            <p className="mt-3 text-sm text-slate-300">Prototype interface</p>
            <p className="mt-1 text-xs text-slate-500">Live data connection not configured</p>
            <div className="mt-4 h-1.5 rounded-full bg-slate-800">
              <div className="h-1.5 w-1/3 rounded-full bg-cyan-500" />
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
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-300">
                DEMO MODE
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800">
                A
              </div>
            </div>
          </header>

          <div className="space-y-7 p-5 md:p-8">
            <div>
              <p className="text-sm text-cyan-400">INTELLIGENT SPACE MONITORING</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
                Protecting the <span className="text-cyan-400">Orbital Environment.</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                Monitor orbital objects, analyse close approaches and identify
                potential collision risks through predictive orbital intelligence.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard label="OBJECTS TRACKED" value="03" detail="Illustrative demo records" icon="◎" />
              <StatCard label="CLOSE APPROACHES" value="02" detail="Sample encounter records" icon="⌁" />
              <StatCard label="HIGH RISK EVENTS" value="01" detail="Illustrative risk flag" icon="△" />
              <StatCard label="SYSTEM STATUS" value="DEMO" detail="Orbital engine not connected" icon="◈" />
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

                  <div className="absolute bottom-4 left-4 text-[10px] tracking-widest text-slate-500">
                    SIMULATED ORBITAL DISPLAY
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#0b1324] p-5">
                <h3 className="font-semibold">Risk Assessment</h3>
                <p className="mt-1 text-xs text-slate-500">Illustrative sample classifications</p>

                <div className="mt-7 space-y-6">
                  {[
                    { name: "Low Risk", width: "75%", color: "bg-emerald-400", count: "01" },
                    { name: "Medium Risk", width: "50%", color: "bg-yellow-400", count: "01" },
                    { name: "High Risk", width: "25%", color: "bg-orange-400", count: "01" },
                  ].map((item) => (
                    <div key={item.name}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="text-slate-300">{item.name}</span>
                        <span className="text-slate-400">{item.count}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800">
                        <div className={`h-2 rounded-full ${item.color}`} style={{ width: item.width }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
                  <p className="text-xs font-semibold text-amber-300">IMPORTANT</p>
                  <p className="mt-2 text-xs leading-5 text-slate-400">
                    These are demonstration values, not calculated collision probabilities.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0b1324]">
              <div className="border-b border-slate-800 p-5">
                <h3 className="font-semibold">Tracked Orbital Objects</h3>
                <p className="mt-1 text-xs text-slate-500">Sample records for interface demonstration only</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-slate-900/70 text-xs text-slate-500">
                    <tr>
                      <th className="px-5 py-4">OBJECT NAME</th>
                      <th className="px-5 py-4">CATALOG ID</th>
                      <th className="px-5 py-4">ALTITUDE</th>
                      <th className="px-5 py-4">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {satellites.map((satellite) => (
                      <tr key={satellite.id} className="border-t border-slate-800">
                        <td className="px-5 py-4 font-medium">{satellite.name}</td>
                        <td className="px-5 py-4 text-slate-400">{satellite.id}</td>
                        <td className="px-5 py-4 text-slate-400">{satellite.altitude}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                            satellite.color === "emerald"
                              ? "bg-emerald-500/10 text-emerald-300"
                              : satellite.color === "amber"
                              ? "bg-amber-500/10 text-amber-300"
                              : "bg-blue-500/10 text-blue-300"
                          }`}>
                            {satellite.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <footer className="border-t border-slate-800 pt-5 text-center text-xs text-slate-600">
              ORBITGUARD · Intelligent Space Debris Monitoring and Collision Alert System
              <p className="mt-2">Student prototype · Demonstration data only · Not for operational collision avoidance</p>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
