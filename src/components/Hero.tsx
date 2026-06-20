import React, { useState } from 'react';
import { Search, Shield, Activity, RefreshCw, Layers, Crosshair, ArrowUpRight } from 'lucide-react';
import { CLIENT_LOGOS } from '../data/mockData';

interface HeroProps {
    onOpenDeployModal: (locationQuery?: string) => void;
    onExploreFleet: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDeployModal, onExploreFleet }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const handleQuickScan = (e: React.FormEvent) => {
        e.preventDefault();
        onOpenDeployModal(searchQuery || 'Global Default Grid (Auto-Assigned)');
    };

    return (
        <section id="home" className="relative pt-32 pb-24 overflow-hidden bg-[#0b0f17]">
            {/* Dynamic Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_70%,transparent_100%)] pointer-events-none"></div>

            {/* Ambient glowing radial gradients */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[140px] pointer-events-none rounded-full"></div>
            <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-teal-600/10 blur-[120px] pointer-events-none rounded-full"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Top Tagline */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-8 animate-pulse">
                    <Activity className="w-4 h-4" />
                    <span>Autonomous Fleet-as-a-Service (FaaS) Portal</span>
                </div>

                {/* Hero Headings */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7 space-y-6">
                        <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
                            Physical World Data. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                                Captured On-Demand.
                            </span> <br />
                            Anywhere on Earth.
                        </h1>

                        <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
                            Operate the world's largest synchronized fleet of autonomous drones, satellites, rovers, and marine gliders. Deploy instantly to harvest ultra-high-resolution LiDAR, hyperspectral, thermal, and sub-meter radar data from any location on the planet.
                        </p>

                        {/* Quick Interactive Search / Scan Launcher */}
                        <div className="pt-2">
                            <form onSubmit={handleQuickScan} className="relative flex items-center bg-slate-900/90 border border-slate-700/80 rounded-2xl p-2 shadow-2xl backdrop-blur-xl group hover:border-slate-600 transition-all">
                                <div className="pl-4 pr-2 text-emerald-400">
                                    <Crosshair className="w-6 h-6 animate-spin-slow" />
                                </div>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Enter location, lat/long coords, or facility name..."
                                    className="w-full bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none pr-4 font-['JetBrains_Mono']"
                                />
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition-all hover:shadow-lg hover:shadow-emerald-500/30 shrink-0 cursor-pointer"
                                >
                                    <Search className="w-4 h-4 text-slate-950" />
                                    <span>Scan Target</span>
                                </button>
                            </form>
                            <div className="flex items-center gap-2 mt-3 text-xs text-slate-400 font-['JetBrains_Mono'] pl-4">
                                <span>⚡ Instant dispatch available for:</span>
                                <button type="button" onClick={() => setSearchQuery('3.4653° S, 62.2159° W (Amazon Basin)')} className="text-emerald-400 hover:underline cursor-pointer">Amazon Basin</button>
                                <span>•</span>
                                <button type="button" onClick={() => setSearchQuery('55.2000° N, 3.8000° E (North Sea Grid)')} className="text-emerald-400 hover:underline cursor-pointer">North Sea Grid</button>
                                <span>•</span>
                                <button type="button" onClick={() => setSearchQuery('24.5000° S, 69.2500° W (Atacama Desert)')} className="text-emerald-400 hover:underline cursor-pointer">Atacama Desert</button>
                            </div>
                        </div>

                        {/* Supporting CTA links */}
                        <div className="flex flex-wrap items-center gap-4 pt-4">
                            <button
                                onClick={onExploreFleet}
                                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold text-sm hover:bg-slate-700/80 transition-all cursor-pointer"
                            >
                                <Layers className="w-4 h-4 text-emerald-400" />
                                <span>Browse Fleet Architecture</span>
                            </button>
                            <a
                                href="#planner"
                                className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-emerald-400 font-semibold transition-colors px-2 py-1 cursor-pointer"
                            >
                                <span>Open Advanced Planner</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Right side: High-Tech Card & Visual representation */}
                    <div className="lg:col-span-5">
                        <div className="relative bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl">
                            <div className="absolute -top-3 -right-3 bg-emerald-500 text-slate-950 px-4 py-1 rounded-full text-xs font-bold font-['JetBrains_Mono'] shadow-lg">
                                LIVE TELEMETRY FEED
                            </div>

                            {/* Main Simulated Screen */}
                            <div className="relative rounded-2xl overflow-hidden aspect-video border border-slate-800 bg-slate-950 group">
                                <img
                                    src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000"
                                    alt="Autonomous data grid visualization"
                                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                                {/* Overlay Scanning Grid & Targets */}
                                <div className="absolute top-4 left-4 flex items-center gap-2 bg-slate-900/90 border border-slate-700 px-3 py-1.5 rounded-lg text-xs text-white font-['JetBrains_Mono'] backdrop-blur-sm">
                                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                                    <span>TARGETING ORBITAL PASS: <strong className="text-emerald-400">SAT-852</strong></span>
                                </div>

                                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 border border-slate-800 p-3 rounded-xl backdrop-blur-md">
                                    <div className="flex items-center justify-between text-xs text-slate-300 font-['JetBrains_Mono'] mb-1">
                                        <span>SECTOR DEPLOYMENT STATUS</span>
                                        <span className="text-emerald-400 font-bold">99.9% COVERAGE</span>
                                    </div>
                                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full w-[99.9%]"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Fleet Metric Counters */}
                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-4">
                                    <div className="text-2xl font-extrabold text-white font-['JetBrains_Mono']">12,480+</div>
                                    <div className="text-xs text-emerald-400 font-semibold mt-1">Autonomous Drones</div>
                                    <div className="text-[11px] text-slate-400 mt-0.5">Airspace 3D LiDAR Swarms</div>
                                </div>
                                <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-4">
                                    <div className="text-2xl font-extrabold text-white font-['JetBrains_Mono']">852</div>
                                    <div className="text-xs text-cyan-400 font-semibold mt-1">LEO Satellites</div>
                                    <div className="text-[11px] text-slate-400 mt-0.5">Synthetic Aperture Radar</div>
                                </div>
                                <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-4">
                                    <div className="text-2xl font-extrabold text-white font-['JetBrains_Mono']">45,120+</div>
                                    <div className="text-xs text-teal-400 font-semibold mt-1">Ground Rovers</div>
                                    <div className="text-[11px] text-slate-400 mt-0.5">Heavy Topographical Crawlers</div>
                                </div>
                                <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-4">
                                    <div className="text-2xl font-extrabold text-white font-['JetBrains_Mono']">8,900+</div>
                                    <div className="text-xs text-blue-400 font-semibold mt-1">Marine Gliders</div>
                                    <div className="text-[11px] text-slate-400 mt-0.5">Sub-surface Bathymetric Probes</div>
                                </div>
                            </div>

                            {/* Status Guarantee */}
                            <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                                <div className="flex items-center gap-1.5">
                                    <Shield className="w-4 h-4 text-emerald-400" />
                                    <span>Fully Automated Legal & Airspace Compliance</span>
                                </div>
                                <div className="flex items-center gap-1 text-emerald-400 font-['JetBrains_Mono']">
                                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                    <span>Real-Time Sync</span>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Client Trust Logos Section */}
                <div className="mt-20 pt-10 border-t border-slate-800/60">
                    <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8 font-['JetBrains_Mono']">
                        Mission-Critical Infrastructure Powered By TerraCapture Swarms
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-center text-center">
                        {CLIENT_LOGOS.map((client, i) => (
                            <div key={i} className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 hover:bg-slate-800/40 transition-colors group">
                                <div className="text-slate-200 font-bold text-sm tracking-tight group-hover:text-emerald-400 transition-colors">
                                    {client.name}
                                </div>
                                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-['JetBrains_Mono'] mt-1">
                                    {client.sector}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
