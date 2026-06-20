import React, { useState } from 'react';
import { MISSION_PRESETS, MissionPreset } from '../data/mockData';
import { MapPin, Sliders, DollarSign, Clock, Terminal, Send, RefreshCw, Layers } from 'lucide-react';

interface MissionPlannerProps {
    onOpenDeployModal: (prefillData?: string) => void;
}

const AVAILABLE_SENSORS = [
    { id: 'lidar', name: 'Dual-Beam LiDAR (3D Point Cloud)', multiplier: 1.2, category: 'Air / Ground' },
    { id: 'sar', name: 'Sub-meter X-Band SAR Radar', multiplier: 1.5, category: 'Orbit' },
    { id: 'hyperspectral', name: 'Hyperspectral (400-1000nm)', multiplier: 1.3, category: 'Air' },
    { id: 'thermal', name: 'Thermal FLIR HD', multiplier: 1.1, category: 'Air / Ground / Orbit' },
    { id: 'sonar', name: 'Multibeam Echo-Sounder', multiplier: 1.4, category: 'Marine' },
    { id: 'gas', name: 'Gas Spectrometer (CO2/Methane)', multiplier: 1.25, category: 'Air / Ground' },
];

export const MissionPlanner: React.FC<MissionPlannerProps> = ({ onOpenDeployModal }) => {
    const [selectedPreset, setSelectedPreset] = useState<MissionPreset>(MISSION_PRESETS[0]);
    const [selectedSensors, setSelectedSensors] = useState<string[]>(['lidar', 'thermal']);
    const [coverageArea, setCoverageArea] = useState<number>(150); // sq km
    const [frequency, setFrequency] = useState<'one-off' | 'daily' | 'weekly'>('one-off');

    // Simulation terminal state
    const [simulating, setSimulating] = useState<boolean>(false);
    const [simLogs, setSimLogs] = useState<string[]>([]);

    // Calculate estimated price
    const calculateEstimate = () => {
        let base = selectedPreset.baseCostPerSqKm * coverageArea;

        // add sensor multipliers
        let sensorMult = 1.0;
        selectedSensors.forEach(sId => {
            const s = AVAILABLE_SENSORS.find(as => as.id === sId);
            if (s) sensorMult += (s.multiplier - 1);
        });

        let freqMult = 1.0;
        if (frequency === 'daily') freqMult = 15.0; // monthly package price for daily scans
        if (frequency === 'weekly') freqMult = 4.0;

        return Math.round(base * sensorMult * freqMult);
    };

    const toggleSensor = (id: string) => {
        if (selectedSensors.includes(id)) {
            if (selectedSensors.length > 1) {
                setSelectedSensors(selectedSensors.filter(s => s !== id));
            }
        } else {
            setSelectedSensors([...selectedSensors, id]);
        }
    };

    const runSimulation = () => {
        setSimulating(true);
        setSimLogs([`[0.0s] Initiating tasking sequence for ${selectedPreset.name}...`]);

        const steps = [
            `[0.4s] Requesting UTM automated airspace & maritime deconfliction...`,
            `[1.1s] Security clearance granted. Aligning EchoSat-9 microSAR orbital pass...`,
            `[1.8s] Waking nearest regional autonomous swarm (${selectedPreset.suggestedVehicles.join(', ')})...`,
            `[2.5s] Performing sensor self-calibration (${selectedSensors.map(s => AVAILABLE_SENSORS.find(a => a.id === s)?.name).join(', ')})...`,
            `[3.2s] 🟢 Simulation Link Established. Standby for live telemetry streaming. Estimated arrival: ${selectedPreset.eta}.`
        ];

        steps.forEach((step, index) => {
            setTimeout(() => {
                setSimLogs(prev => [...prev, step]);
                if (index === steps.length - 1) {
                    setSimulating(false);
                }
            }, (index + 1) * 800);
        });
    };

    const handleLaunchProduction = () => {
        const summary = `Mission Package: ${selectedPreset.name} (${coverageArea} sq km). Sensors: ${selectedSensors.join(', ')}. Frequency: ${frequency}. Est. Cost: $${calculateEstimate().toLocaleString()}`;
        onOpenDeployModal(summary);
    };

    return (
        <section id="planner" className="py-24 bg-[#0b0f17] border-t border-slate-800/80 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Title */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-4 font-['JetBrains_Mono']">
                        <Sliders className="w-4 h-4" />
                        <span>Real-Time Fleet Dispatch Simulator</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                        Interactive Mission Planner
                    </h2>
                    <p className="text-slate-300 mt-4 text-base leading-relaxed">
                        Select a geographic target, equip custom sensor payloads, and configure scan frequency. Calculate instant estimates and simulate an automated dispatch sequence below.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Left Column: Configuration Form */}
                    <div className="lg:col-span-7 space-y-8">

                        {/* Step 1: Target Zone Preset */}
                        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md">
                            <h3 className="text-sm font-bold uppercase text-slate-400 tracking-wider mb-4 font-['JetBrains_Mono'] flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-emerald-400" />
                                <span>1. Select Global Biome / Target Zone</span>
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {MISSION_PRESETS.map((preset) => (
                                    <button
                                        key={preset.id}
                                        onClick={() => {
                                            setSelectedPreset(preset);
                                            setSimLogs([]);
                                        }}
                                        className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${selectedPreset.id === preset.id
                                                ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-lg shadow-emerald-500/10'
                                                : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/50 hover:border-slate-700'
                                            }`}
                                    >
                                        <div className="font-bold text-sm text-slate-100">{preset.name}</div>
                                        <div className="text-xs text-slate-400 mt-1 font-['JetBrains_Mono']">{preset.coords}</div>
                                        <div className="text-[11px] text-emerald-400/90 mt-2 font-medium">Terrain: {preset.terrain}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Step 2: Coverage Area & Scan Frequency */}
                        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md space-y-6">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="text-sm font-bold uppercase text-slate-400 tracking-wider font-['JetBrains_Mono']">
                                        2. Coverage Area Size
                                    </label>
                                    <span className="text-emerald-400 font-extrabold text-base font-['JetBrains_Mono']">
                                        {coverageArea} sq km
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min="10"
                                    max="2000"
                                    step="10"
                                    value={coverageArea}
                                    onChange={(e) => setCoverageArea(Number(e.target.value))}
                                    className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer h-2"
                                />
                                <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-['JetBrains_Mono']">
                                    <span>10 sq km (Spot audit)</span>
                                    <span>1,000 sq km (Regional corridor)</span>
                                    <span>2,000 sq km (Mega survey)</span>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-bold uppercase text-slate-400 tracking-wider font-['JetBrains_Mono'] block mb-3">
                                    3. Scan Recurrence & Frequency
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {([
                                        { id: 'one-off', label: 'Single On-Demand Pass', desc: 'One-time capture' },
                                        { id: 'weekly', label: 'Weekly Persistence', desc: '4 updates / mo' },
                                        { id: 'daily', label: 'Daily Autonomous Feed', desc: 'Continuous stream' },
                                    ] as const).map((freq) => (
                                        <button
                                            key={freq.id}
                                            onClick={() => setFrequency(freq.id)}
                                            className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${frequency === freq.id
                                                    ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-md shadow-emerald-500/10'
                                                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                                                }`}
                                        >
                                            <div className="font-bold text-xs">{freq.label}</div>
                                            <div className="text-[10px] text-slate-500 mt-1 font-['JetBrains_Mono']">{freq.desc}</div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Step 3: Sensor Array Loadout */}
                        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-bold uppercase text-slate-400 tracking-wider font-['JetBrains_Mono'] flex items-center gap-2">
                                    <Layers className="w-4 h-4 text-emerald-400" />
                                    <span>4. Equip Custom Sensor Arrays</span>
                                </h3>
                                <span className="text-xs text-slate-400 font-['JetBrains_Mono']">Select at least 1</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {AVAILABLE_SENSORS.map((sensor) => {
                                    const isSelected = selectedSensors.includes(sensor.id);
                                    return (
                                        <button
                                            key={sensor.id}
                                            onClick={() => toggleSensor(sensor.id)}
                                            className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${isSelected
                                                    ? 'bg-emerald-500 text-slate-950 font-bold border-emerald-500 shadow-md'
                                                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800/50 hover:border-slate-700'
                                                }`}
                                        >
                                            <div>
                                                <div className="text-xs font-semibold">{sensor.name}</div>
                                                <div className={`text-[10px] mt-0.5 font-['JetBrains_Mono'] ${isSelected ? 'text-slate-900' : 'text-slate-500'}`}>
                                                    Platform: {sensor.category}
                                                </div>
                                            </div>
                                            <div className={`text-xs font-['JetBrains_Mono'] px-2 py-1 rounded-lg ${isSelected ? 'bg-slate-950 text-emerald-400 font-bold' : 'bg-slate-900 text-slate-400'}`}>
                                                x{sensor.multiplier}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Calculations & Simulated Terminal */}
                    <div className="lg:col-span-5 space-y-6">

                        {/* Summary Card */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-md">

                            {/* Preset Visual Header */}
                            <div className="relative h-48 bg-slate-950">
                                <img
                                    src={selectedPreset.backgroundUrl}
                                    alt={selectedPreset.name}
                                    className="w-full h-full object-cover opacity-70"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>
                                <div className="absolute bottom-4 left-6 right-6">
                                    <span className="text-[10px] bg-slate-800 text-slate-300 font-['JetBrains_Mono'] px-2.5 py-1 rounded-full uppercase border border-slate-700">
                                        TARGET SECTOR ACTIVE
                                    </span>
                                    <h4 className="text-xl font-extrabold text-white mt-2 tracking-tight">{selectedPreset.name}</h4>
                                </div>
                            </div>

                            {/* Estimate Breakdown */}
                            <div className="p-6 space-y-6">
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    {selectedPreset.description}
                                </p>

                                {/* Dispatch Parameters */}
                                <div className="space-y-3 pt-2 border-t border-slate-800">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-400 font-['JetBrains_Mono']">Suggested Fleet Platform:</span>
                                        <span className="text-slate-200 font-bold">{selectedPreset.suggestedVehicles.join(', ')}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-400 font-['JetBrains_Mono']">Environmental Challenge:</span>
                                        <span className="text-yellow-400 font-bold">{selectedPreset.difficulty}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-400 font-['JetBrains_Mono']">Estimated Arrival (ETA):</span>
                                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            <span>{selectedPreset.eta}</span>
                                        </span>
                                    </div>
                                </div>

                                {/* Estimated Price Tag */}
                                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                                    <div>
                                        <div className="text-xs text-slate-400 font-['JetBrains_Mono'] uppercase">
                                            Calculated Mission Quote
                                        </div>
                                        <div className="text-3xl font-extrabold text-white font-['JetBrains_Mono'] mt-1">
                                            ${calculateEstimate().toLocaleString()}
                                        </div>
                                        <div className="text-[10px] text-slate-500 mt-0.5">
                                            {frequency === 'one-off' ? 'Estimated total for single pass' : `Estimated total per month (${frequency})`}
                                        </div>
                                    </div>
                                    <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                                        <DollarSign className="w-6 h-6" />
                                    </div>
                                </div>

                                {/* Simulation Launcher Button */}
                                <div>
                                    <button
                                        onClick={runSimulation}
                                        disabled={simulating}
                                        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm transition-all border border-slate-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                                    >
                                        {simulating ? (
                                            <>
                                                <RefreshCw className="w-4 h-4 text-emerald-400 animate-spin" />
                                                <span>Running Automated Simulation...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Terminal className="w-4 h-4 text-emerald-400" />
                                                <span>Launch Test Dispatch Simulation</span>
                                            </>
                                        )}
                                    </button>
                                </div>

                                {/* Simulation Live Output Console */}
                                {simLogs.length > 0 && (
                                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 font-['JetBrains_Mono'] text-xs text-slate-300 space-y-2 max-h-56 overflow-y-auto shadow-inner animate-fadeIn">
                                        <div className="flex items-center justify-between text-[11px] text-slate-500 pb-2 border-b border-slate-800/80">
                                            <span className="flex items-center gap-1.5 text-emerald-400">
                                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                                <span>MISSION CONSOLE SIMULATOR</span>
                                            </span>
                                            <span>SYSTEM V4.9</span>
                                        </div>
                                        {simLogs.map((log, index) => (
                                            <div key={index} className="leading-relaxed animate-fadeIn">
                                                {log}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Production Booking Button */}
                                <button
                                    onClick={handleLaunchProduction}
                                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-extrabold text-base transition-all hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                                >
                                    <Send className="w-5 h-5 text-slate-950" />
                                    <span>Deploy Live Mission to Production</span>
                                </button>

                                <p className="text-center text-[11px] text-slate-500 font-['JetBrains_Mono']">
                                    🔒 Requires commercial billing clearance or enterprise FaaS subscription.
                                </p>

                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};
