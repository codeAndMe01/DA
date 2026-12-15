import { useRef, useState } from 'react';
import { Pause, Play, Truck, Users, Volume2, VolumeX, Wrench } from 'lucide-react';
import {
  COVERAGE_ZONES,
  DAILY_CAPACITY,
  MACHINERY_SPECS,
  MEDIA_SLOTS,
} from '../data/daniaData';

export function InfrastructureSection() {
  const [activeMachineId, setActiveMachineId] = useState<string>(MACHINERY_SPECS[0].id);
  const [activeZoneId, setActiveZoneId] = useState<string>(COVERAGE_ZONES[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeMachine =
    MACHINERY_SPECS.find((machine) => machine.id === activeMachineId) ?? MACHINERY_SPECS[0];
  const activeZone =
    COVERAGE_ZONES.find((zone) => zone.id === activeZoneId) ?? COVERAGE_ZONES[0];

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section id="infrastructure" className="section bg-[#0A0E14] text-white">
      <div className="wrap">
        {/* Section header */}
        <div className="section-head">
          <h2 className="h2">Our own machines, crews and vehicles.</h2>
          <p className="lede !text-slate-400">
            We don't broker your job out. Printing, lamination, fabrication and installation run from
            our Lucknow facility with 50+ full-time specialists.
          </p>
        </div>

        {/* Row 1: Real Production Floor Video + Interactive Machine Specification Inspector */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-4 lg:mt-16 lg:gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-2xl bg-[#111823] lg:col-span-6">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              poster={MEDIA_SLOTS.facilityPrinter}
              className="h-full min-h-[420px] w-full object-cover"
            >
              <source src={MEDIA_SLOTS.productionVideo} type="video/mp4" />
            </video>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0E14]/90 via-[#0A0E14]/20 to-transparent"
            />

            {/* Video playback controls */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause production video' : 'Play production video'}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0A0E14]/80 text-white backdrop-blur-sm transition-colors hover:bg-[#009FE3]"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute production video' : 'Mute production video'}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0A0E14]/80 text-white backdrop-blur-sm transition-colors hover:bg-[#009FE3]"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>

            <div className="absolute right-6 bottom-6 left-6">
              <p className="text-xs font-medium text-[#009FE3] tabular-nums">
                Live Production Floor · Dollar Bigboss Campaign Run
              </p>
              <p className="mt-1 font-display text-lg font-bold text-white">
                Lucknow Production Centre of Excellence
              </p>
              <p className="mt-1 text-xs text-slate-300">
                3 Solvent Printers · Eco-Solvent Line · Commercial Lamination
              </p>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between rounded-2xl bg-[#111823] p-5 sm:p-8 lg:col-span-6">
            <div>
              {/* Machine selector tabs */}
              <div
                role="tablist"
                aria-label="Inspect machinery specifications"
                className="flex gap-1 rounded-full bg-[#0A0E14] p-1"
              >
                {MACHINERY_SPECS.map((machine) => {
                  const isSelected = machine.id === activeMachine.id;
                  return (
                    <button
                      key={machine.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveMachineId(machine.id)}
                      className={`min-h-10 min-w-0 flex-1 cursor-pointer truncate rounded-full px-2 text-xs font-semibold transition-colors duration-150 ${
                        isSelected
                          ? 'bg-white text-[#0A0E14]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {machine.model.split(' ')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-[#009FE3]">{activeMachine.category}</p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                  {activeMachine.model}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {activeMachine.role}
                </p>
              </div>

              <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {activeMachine.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-slate-400 sm:col-span-4">
                      {spec.label}
                    </dt>
                    <dd className="text-xs font-medium text-white tabular-nums sm:col-span-8">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-5 text-xs text-slate-400 tabular-nums">
              Highlight: <span className="text-white">{activeMachine.highlight}</span>
            </p>
          </div>
        </div>

        {/* Row 2: Daily Production Throughput Table */}
        <div className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-xl font-bold tracking-tight text-white">
              Daily Production &amp; Installation Throughput
            </h3>
            <p className="text-xs text-slate-400">
              Verified operational capacity across 2 printing shifts and field teams
            </p>
          </div>

          {/* Phones: stacked rows instead of a sideways-scrolling table */}
          <ul className="mt-5 divide-y divide-white/10 border-y border-white/10 md:hidden">
            {DAILY_CAPACITY.map((row) => (
              <li key={row.activity} className="py-4">
                <p className="text-sm text-slate-400">{row.activity}</p>
                <p className="mt-1 font-display text-lg font-semibold tabular-nums">{row.dailyOutput}</p>
                <p className="mt-1 text-xs text-slate-500">{row.teamStructure}</p>
              </li>
            ))}
          </ul>

          <div className="mt-5 hidden overflow-x-auto rounded-2xl border border-white/10 md:block">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10 bg-[#111927] text-xs font-semibold text-slate-300">
                  <th className="px-5 py-3.5">Division</th>
                  <th className="px-5 py-3.5">Operational Scope</th>
                  <th className="px-5 py-3.5">Daily Output Capacity</th>
                  <th className="px-5 py-3.5">Manpower &amp; Setup</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {DAILY_CAPACITY.map((row) => (
                  <tr key={row.activity} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4 text-xs font-medium text-[#009FE3] whitespace-nowrap">
                      {row.division}
                    </td>
                    <td className="px-5 py-4 font-medium text-white">{row.activity}</td>
                    <td className="px-5 py-4 text-sm font-semibold text-white tabular-nums whitespace-nowrap">
                      {row.dailyOutput}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-300">{row.teamStructure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Row 3: Team Structure & Interactive Regional Coverage Footprint */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:mt-6 lg:grid-cols-12 lg:gap-6">
          {/* Manpower & Fleet summary */}
          <div className="grid grid-cols-1 gap-6 rounded-2xl bg-[#111823] p-6 sm:grid-cols-3 sm:p-8 lg:col-span-5 lg:grid-cols-1">
            <div className="flex items-start gap-4">
              <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#009FE3]" aria-hidden="true" />
              <div>
                <p className="text-lg font-bold text-white tabular-nums">
                  47 – 52 Full-Time Staff
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  12 printing operators across 2 shifts, plus 35–40 dedicated fabrication &amp;
                  on-site installation technicians.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-white/10 pt-5 sm:border-t-0 sm:pt-0 lg:border-t lg:pt-5">
              <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-[#009FE3]" aria-hidden="true" />
              <div>
                <p className="text-lg font-bold text-white tabular-nums">
                  5 Work Supervisors
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Dedicated field supervisors controlling fabrication tolerances, site safety, and
                  final installation sign-off.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-white/10 pt-5 sm:border-t-0 sm:pt-0 lg:border-t lg:pt-5">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#009FE3]" aria-hidden="true" />
              <div>
                <p className="text-lg font-bold text-white tabular-nums">
                  9 Installation Vehicles
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  4 company-owned dispatch vehicles backed by 5 dedicated outsourced fleet units
                  for peak-season brand rollouts.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Coverage Region Explorer */}
          <div className="flex min-w-0 flex-col justify-between rounded-2xl bg-[#111823] p-5 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#009FE3]">Working Region &amp; Reach</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    Uttar Pradesh to PAN India Rollout Network
                  </h3>
                </div>

                <div
                  role="tablist"
                  aria-label="Select operating region"
                  className="flex w-full gap-1 rounded-2xl bg-[#0A0E14] p-1 sm:w-auto"
                >
                  {COVERAGE_ZONES.map((zone) => {
                    const isSelected = zone.id === activeZone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveZoneId(zone.id)}
                        className={`min-h-10 flex-1 cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'bg-white text-[#0A0E14]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {zone.name.split(' (')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="text-xs font-medium text-slate-400">
                  {activeZone.badge} <span aria-hidden="true" className="mx-2">·</span>
                  <span className="text-white">{activeZone.turnaround}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {activeZone.fleetNote}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-semibold text-slate-400">Key Operational Hubs</p>
                  <p className="mt-2 font-display text-base font-semibold leading-relaxed text-white">
                    {activeZone.hubs.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-400">
              <span>Headquartered in Lucknow (U.P.)</span>
              <span className="tabular-nums text-slate-300">
                Single-Site &amp; Multi-District Execution
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
