import React, { useState } from 'react';
import { FLEET_DATA, VehicleSpec } from '../data/mockData';
import { Plane, Globe, Disc, Anchor, Cpu, Compass, Timer, Zap, CheckCircle2, Navigation } from 'lucide-react';

interface FleetShowcaseProps {
    onOpenDeployModal: (prefillVehicle?: string) => void;
}

export const FleetShowcase: React.FC<FleetShowcaseProps> = ({ onOpenDeployModal }) => {
    const [activeCategory, setActiveCategory] = useState<'all' | 'air' | 'orbit' | 'ground' | 'marine'>('all');

    const filteredFleet = activeCategory === 'all'
        ? FLEET_DATA
        : FLEET_DATA.filter(v => v.category === activeCategory);

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'air': return <Plane className="w-4 h-4 text-emerald-400" />;
            case 'orbit': return <Globe className="w-4 h-4 text-cyan-400" />;
            case 'ground': return <Disc className="w-4 h-4 text-teal-400" />;
            case 'marine': return <Anchor className="w-4 h-4 text-blue-400" />;
            default: return <Cpu className="w-4 h-4 text-emerald-400" />;
        }
    };

    const getCategoryColor = (category: string) => {
        switch (category) {
            case 'air': return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400';
            case 'orbit': return 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400';
            case 'ground': return 'bg-teal-500/10 border-teal-500/30 text-teal-400';
            case 'marine': return 'bg-blue-500/10 border-blue-500/30 text-blue-400';
            default: return 'bg-slate-500/10 border-slate-500/30 text-slate-400';
        }
    };

    return (
        <section id="fleet" className="py-24 bg-[#0d131f] border-t border-slate-800/80 relative overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold uppercase tracking-widest mb-4 font-['JetBrains_Mono']">
                            <Cpu className="w-4 h-4 text-emerald-400" />
                            <span>Hardware & Swarm Specifications</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                            The Autonomous Fleet Architecture
                        </h2>
                        <p className="text-slate-300 mt-4 text-base leading-relaxed">
                            Every vehicle in the TerraCapture grid is engineered with redundant high-fidelity sensor bays, military-grade telemetry encryptions, and autonomous SLAM pathfinding. Ready for tasking in any extreme environment.
                        </p>
                    </div>

                    {/* Category Filter Tabs */}
                    <div className="flex flex-wrap gap-2 bg-slate-900/80 p-2 rounded-2xl border border-slate-800 shrink-0">
                        {(['all', 'air', 'orbit', 'ground', 'marine'] as const).map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider font-['JetBrains_Mono'] transition-all cursor-pointer ${activeCategory === cat
                                        ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                                    }`}
                            >
                                {cat !== 'all' && getCategoryIcon(cat)}
                                <span>{cat}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Fleet Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {filteredFleet.map((vehicle: VehicleSpec) => (
                        <div
                            key={vehicle.id}
                            className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-700 transition-all group flex flex-col justify-between"
                        >
                            <div>
                                {/* Image & Badges */}
                                <div className="relative h-64 overflow-hidden bg-slate-950">
                                    <img
                                        src={vehicle.image}
                                        alt={vehicle.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>

                                    <div className="absolute top-4 left-4 flex items-center gap-2">
                                        <span className={`px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider font-['JetBrains_Mono'] flex items-center gap-1.5 ${getCategoryColor(vehicle.category)}`}>
                                            {getCategoryIcon(vehicle.category)}
                                            <span>{vehicle.category.toUpperCase()} CLASS</span>
                                        </span>
                                    </div>

                                    <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md border border-slate-800 px-3 py-1 rounded-full text-xs text-slate-300 font-['JetBrains_Mono']">
                                        Active Swarm: <strong className="text-white">{vehicle.activeCount.toLocaleString()} units</strong>
                                    </div>

                                    <div className="absolute bottom-4 left-6 right-6">
                                        <h3 className="text-2xl font-extrabold text-white tracking-tight">{vehicle.name}</h3>
                                        <p className="text-xs text-slate-300 font-semibold mt-1">{vehicle.title}</p>
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="p-6 space-y-6">
                                    <p className="text-sm text-slate-300 leading-relaxed">
                                        {vehicle.desc}
                                    </p>

                                    {/* Specification Table */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-slate-800/80">
                                        <div>
                                            <div className="flex items-center gap-1 text-[10px] text-slate-400 font-['JetBrains_Mono'] uppercase">
                                                <Compass className="w-3 h-3 text-emerald-400" />
                                                <span>Range</span>
                                            </div>
                                            <div className="text-xs font-bold text-slate-100 mt-1">{vehicle.specs.range}</div>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1 text-[10px] text-slate-400 font-['JetBrains_Mono'] uppercase">
                                                <Zap className="w-3 h-3 text-emerald-400" />
                                                <span>Max Speed</span>
                                            </div>
                                            <div className="text-xs font-bold text-slate-100 mt-1">{vehicle.specs.speed}</div>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1 text-[10px] text-slate-400 font-['JetBrains_Mono'] uppercase">
                                                <Timer className="w-3 h-3 text-emerald-400" />
                                                <span>Endurance</span>
                                            </div>
                                            <div className="text-xs font-bold text-slate-100 mt-1">{vehicle.specs.endurance}</div>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1 text-[10px] text-slate-400 font-['JetBrains_Mono'] uppercase">
                                                <Navigation className="w-3 h-3 text-emerald-400" />
                                                <span>Deployment</span>
                                            </div>
                                            <div className="text-xs font-bold text-slate-100 mt-1">{vehicle.specs.deploymentTime}</div>
                                        </div>
                                    </div>

                                    {/* Sensor Loadout */}
                                    <div>
                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest font-['JetBrains_Mono'] mb-3">
                                            Equipped Sensor Array
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {vehicle.sensors.map((sensor, i) => (
                                                <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700 text-xs text-slate-200 font-medium">
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                                    <span>{sensor}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Sample Application */}
                                    <div className="bg-slate-950/60 rounded-2xl p-4 border border-slate-800/80 text-xs">
                                        <span className="text-emerald-400 font-bold font-['JetBrains_Mono']">Typical Mission Target: </span>
                                        <span className="text-slate-300">{vehicle.sampleUse}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Trigger */}
                            <div className="p-6 pt-0">
                                <button
                                    onClick={() => onOpenDeployModal(`Tasking Request: ${vehicle.name} (${vehicle.category.toUpperCase()} Class)`)}
                                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-white font-bold text-sm transition-all duration-200 border border-slate-700 hover:border-emerald-500 group/btn cursor-pointer shadow-md"
                                >
                                    <Navigation className="w-4 h-4 text-emerald-400 group-hover/btn:text-slate-950 transition-colors" />
                                    <span>Configure & Task {vehicle.name}</span>
                                </button>
                            </div>

                        </div>
                    ))}
                </div>

                {/* Fleet Add-on Note */}
                <div className="mt-12 p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                    <div>
                        <h4 className="text-lg font-bold text-white tracking-tight">Need a custom hardware payload or proprietary sensor integration?</h4>
                        <p className="text-sm text-slate-400 mt-1">Our hardware engineering teams in Austin and Seattle can mount customer-specific sensors within 14 business days.</p>
                    </div>
                    <button
                        onClick={() => onOpenDeployModal('Custom Sensor Payload Integration Inquiry')}
                        className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-sm shrink-0 transition-all cursor-pointer"
                    >
                        Request Payload Integration
                    </button>
                </div>

            </div>
        </section>
    );
};
