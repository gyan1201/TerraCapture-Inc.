import React, { useState, useEffect } from 'react';
import { TELEMETRY_FEED, TelemetryEvent } from '../data/mockData';
import { Activity, Radio, Signal, Cpu, Terminal, AlertCircle } from 'lucide-react';

interface LiveTelemetryProps {
    onOpenDeployModal: (prefillData?: string) => void;
}

export const LiveTelemetry: React.FC<LiveTelemetryProps> = ({ onOpenDeployModal }) => {
    const [telemetryList, setTelemetryList] = useState<TelemetryEvent[]>(TELEMETRY_FEED);
    const [selectedEvent, setSelectedEvent] = useState<TelemetryEvent | null>(TELEMETRY_FEED[0]);
    const [isUpdating, setIsUpdating] = useState(false);

    // Simulate real-time updates to signal strengths and transmission times
    useEffect(() => {
        const interval = setInterval(() => {
            setIsUpdating(true);
            setTelemetryList(prev => prev.map(item => ({
                ...item,
                signalStrength: Math.min(100, Math.max(85, item.signalStrength + (Math.floor(Math.random() * 5) - 2))),
                lastTransmission: `${Math.floor(Math.random() * 8) + 1}s ago`
            })));
            const timer = setTimeout(() => setIsUpdating(false), 600);
            return () => clearTimeout(timer);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'CAPTURING': return 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400';
            case 'DEPLOYING': return 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400';
            case 'CALIBRATING': return 'bg-yellow-500/20 border-yellow-500/40 text-yellow-400';
            default: return 'bg-slate-500/20 border-slate-500/40 text-slate-400';
        }
    };

    return (
        <section id="telemetry" className="py-24 bg-[#0d131f] border-t border-slate-800/80 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-4 font-['JetBrains_Mono']">
                            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                            <span>Global Mission Feed</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                            Global Fleet Telemetry & Live Data Feeds
                        </h2>
                        <p className="text-slate-300 mt-4 text-base leading-relaxed">
                            Explore real-time data packets currently being harvested across the world by TerraCapture autonomous units in loiter or active capture tasking. Select an active mission to inspect raw telemetry.
                        </p>
                    </div>

                    {/* Live Sync Status Indicator */}
                    <div className="flex items-center gap-3 bg-slate-900/90 border border-slate-800 px-4 py-2.5 rounded-2xl shrink-0 backdrop-blur-md shadow-lg">
                        <Radio className={`w-5 h-5 text-emerald-400 ${isUpdating ? 'animate-ping' : ''}`} />
                        <div>
                            <div className="text-xs font-bold text-white font-['JetBrains_Mono']">
                                {isUpdating ? 'SYNCING DATA PACKETS...' : 'TELEMETRY STREAM: SECURE'}
                            </div>
                            <div className="text-[10px] text-slate-400 font-['JetBrains_Mono'] mt-0.5">
                                Latency: 14ms | Global Mesh Active
                            </div>
                        </div>
                    </div>
                </div>

                {/* Two column interactive grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Telemetry List */}
                    <div className="lg:col-span-7 space-y-4">
                        {telemetryList.map((item) => {
                            const isSelected = selectedEvent?.id === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setSelectedEvent(item)}
                                    className={`w-full text-left p-6 rounded-3xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${isSelected
                                            ? 'bg-slate-900 border-emerald-500 shadow-xl shadow-emerald-500/10'
                                            : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700'
                                        }`}
                                >
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3 flex-wrap">
                                            <span className="text-xs font-extrabold text-slate-300 font-['JetBrains_Mono'] bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                                                {item.vehicleId}
                                            </span>
                                            <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-md border font-['JetBrains_Mono'] ${getStatusColor(item.status)}`}>
                                                {item.status}
                                            </span>
                                            <span className="text-xs text-slate-400 font-['JetBrains_Mono'] flex items-center gap-1">
                                                <Signal className="w-3.5 h-3.5 text-emerald-400" />
                                                <span>{item.signalStrength}%</span>
                                            </span>
                                        </div>

                                        <div className="text-base font-bold text-white tracking-tight">
                                            {item.location}
                                        </div>

                                        <div className="text-xs text-slate-400 font-['JetBrains_Mono']">
                                            Active Target: <span className="text-slate-200">{item.task}</span>
                                        </div>
                                    </div>

                                    {/* Right side metrics */}
                                    <div className="sm:text-right shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-800 flex sm:flex-col justify-between sm:justify-center">
                                        <div className="text-xs font-bold text-slate-100 font-['JetBrains_Mono']">
                                            {item.altitudeDepth}
                                        </div>
                                        <div className="text-[11px] text-emerald-400 font-['JetBrains_Mono'] sm:mt-1">
                                            Sync: {item.lastTransmission}
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Raw Telemetry Inspector Card */}
                    <div className="lg:col-span-5">
                        {selectedEvent && (
                            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl sticky top-28 space-y-6">

                                {/* Header */}
                                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                                    <div className="flex items-center gap-2">
                                        <Terminal className="w-5 h-5 text-emerald-400" />
                                        <span className="font-bold text-sm text-white font-['JetBrains_Mono']">
                                            RAW PACKET INSPECTOR
                                        </span>
                                    </div>
                                    <span className="text-xs text-slate-400 font-['JetBrains_Mono']">
                                        ID: {selectedEvent.id}
                                    </span>
                                </div>

                                {/* Inspect Target Details */}
                                <div>
                                    <div className="text-xs text-slate-400 font-['JetBrains_Mono'] uppercase">Selected Target Vehicle</div>
                                    <div className="text-xl font-extrabold text-white mt-1 font-['JetBrains_Mono']">{selectedEvent.vehicleId}</div>
                                    <div className="text-xs text-emerald-400 mt-1 font-medium">{selectedEvent.location}</div>
                                </div>

                                {/* Simulated Data Values */}
                                <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-4 font-['JetBrains_Mono'] text-xs text-slate-300 space-y-3">
                                    <div className="flex justify-between items-center pb-2 border-b border-slate-800/60 text-slate-400 text-[11px]">
                                        <span>PARAMETER</span>
                                        <span>REAL-TIME STREAM VALUE</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Position Lock</span>
                                        <span className="text-slate-100 font-bold">Encrypted / UTM Verified</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Environment Stress</span>
                                        <span className="text-emerald-400 font-bold">Nominal (0.92G)</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Laser Refraction Index</span>
                                        <span className="text-slate-100 font-bold">1.00029 (Clear)</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Sensor Thermal Status</span>
                                        <span className="text-slate-100 font-bold">24.2°C / Internally Regulated</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Current Payload Task</span>
                                        <span className="text-cyan-400 font-bold truncate max-w-[180px]">{selectedEvent.task}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Data Pipeline Lock</span>
                                        <span className="text-emerald-400 font-bold">STABLE (100 Gbps Link)</span>
                                    </div>
                                </div>

                                <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 flex items-start gap-3">
                                    <AlertCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                    <p className="leading-relaxed">
                                        This vehicle is part of the shared autonomous public grid. You can inject high-priority interrupt tasking to re-route this unit to your custom coordinates.
                                    </p>
                                </div>

                                {/* Request Tasking Override Button */}
                                <button
                                    onClick={() => onOpenDeployModal(`Tasking Override Request for ${selectedEvent.vehicleId} over ${selectedEvent.location}`)}
                                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-white font-bold text-sm transition-all border border-slate-700 hover:border-emerald-500 group cursor-pointer shadow-md"
                                >
                                    <Cpu className="w-4 h-4 text-emerald-400 group-hover:text-slate-950 transition-colors" />
                                    <span>Request Target Tasking Override</span>
                                </button>

                            </div>
                        )}
                    </div>

                </div>

            </div>
        </section>
    );
};
