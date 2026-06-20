import React, { useState } from 'react';
import { Layers, Eye, Flame, Radar } from 'lucide-react';

interface SolutionsProps {
    onOpenDeployModal: (solutionInterest?: string) => void;
}

const SENSOR_LAYERS = [
    {
        id: 'optical',
        name: 'Optical High-Res (25cm)',
        icon: Eye,
        image: 'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&q=80&w=1200',
        desc: 'Pure sub-meter optical imagery captured via low-earth orbit satellites and low-altitude AeroScout drone passes. Ideal for visual asset verification and structural surveys.'
    },
    {
        id: 'thermal',
        name: 'Thermal FLIR Infrared HD',
        icon: Flame,
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200',
        desc: 'Exposes thermal anomalies, heat fluxes in power grids, underground geothermal leaks, and active fire perimeter lines through dense smoke and absolute darkness.'
    },
    {
        id: 'lidar',
        name: 'Dual-Beam LiDAR Point Cloud',
        icon: Radar,
        image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=1200',
        desc: 'Strips away dense forest canopy and surface vegetation to reveal raw underlying ground topography, exact volumetric measurements, and millimeter-level elevation changes.'
    }
];

const SECTORS = [
    {
        title: 'Climate Auditing & Carbon Tracking',
        desc: 'Automate the verification of carbon offset preserves, measure absolute biomass density, and track illicit logging activities without ground personnel.',
        tags: ['Biomass LiDAR', 'Methane Gas Spectrometer', 'Hyper-spectral analysis']
    },
    {
        title: 'Mining & Resource Exploration',
        desc: 'Continuous structural monitoring of open-pit mine wall stability, early leak detection in tailings dams, and automated lithium surface exploration.',
        tags: ['Sub-meter SAR Radar', 'Soil Spectrometer', 'Ground-Penetrating Radar']
    },
    {
        title: 'Critical Infrastructure & Power Grids',
        desc: 'Inspect high-voltage transmission lines for vegetation encroachment, survey subsea wind farm cabling, and analyze bridge structural stress.',
        tags: ['HD Optical', 'Thermal FLIR', 'Multibeam Sonar']
    },
    {
        title: 'Disaster Relief & Rapid Emergency Response',
        desc: 'Instant post-earthquake rubble mapping, automated wildfire boundary tracking, and real-time flood plain contouring to guide rescue teams.',
        tags: ['15-min dispatch queue', 'SAR Cloud Penetration', 'Thermal human tracking']
    },
    {
        title: 'Maritime Defense & Deep Ocean Intelligence',
        desc: 'Autonomous loitering over major shipping corridors to spot dark vessels, track oil slicks, and survey deep-sea communication cables.',
        tags: ['Wave-Glider Swarms', 'Acoustic Doppler', 'Autonomous Loiter']
    },
    {
        title: 'Precision Agriculture & Forestry',
        desc: 'High-frequency scans to determine topsoil moisture content, early disease vector identification in crops, and automated harvest readiness metrics.',
        tags: ['Hyperspectral (400-1000nm)', 'Daily Autonomous Feeds', 'GeoTIFF Export']
    }
];

export const Solutions: React.FC<SolutionsProps> = ({ onOpenDeployModal }) => {
    const [activeLayer, setActiveLayer] = useState(SENSOR_LAYERS[0]);

    return (
        <section id="solutions" className="py-24 bg-[#0b0f17] border-t border-slate-800/80 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-4 font-['JetBrains_Mono']">
                        <Layers className="w-4 h-4" />
                        <span>Industrial Capabilities</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                        Multi-Layer Sensor Array & Industrial Solutions
                    </h2>
                    <p className="text-slate-300 mt-4 text-base leading-relaxed">
                        TerraCapture enables non-invasive, ultra-precise physical world analysis across key global sectors. Switch between sensor layers below to see how our autonomous fleet captures the exact same target through different technological lenses.
                    </p>
                </div>

                {/* Interactive Sensor Viewport */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl mb-24">
                    <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-950/60">
                        <div>
                            <div className="text-xs text-slate-400 font-['JetBrains_Mono'] uppercase">INTERACTIVE SENSOR LENS SIMULATOR</div>
                            <h3 className="text-xl font-extrabold text-white tracking-tight mt-0.5">Atacama Mining & Surrounding Biome Scan</h3>
                        </div>

                        {/* Toggle tabs */}
                        <div className="flex flex-wrap gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
                            {SENSOR_LAYERS.map((layer) => {
                                const Icon = layer.icon;
                                const isSelected = activeLayer.id === layer.id;
                                return (
                                    <button
                                        key={layer.id}
                                        onClick={() => setActiveLayer(layer)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${isSelected
                                            ? 'bg-emerald-500 text-slate-950 shadow-md'
                                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                                            }`}
                                    >
                                        <Icon className="w-4 h-4" />
                                        <span>{layer.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Viewport Image */}
                    <div className="relative aspect-video max-h-[550px] w-full overflow-hidden bg-slate-950">
                        <img
                            src={activeLayer.image}
                            alt={activeLayer.name}
                            className="w-full h-full object-cover transition-opacity duration-500 opacity-85"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                        <div className="absolute bottom-6 left-6 right-6 md:left-10 md:right-10 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 backdrop-blur-md shadow-2xl max-w-3xl">
                            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold font-['JetBrains_Mono'] uppercase mb-2">
                                <activeLayer.icon className="w-4 h-4" />
                                <span>Active Lens: {activeLayer.name}</span>
                            </div>
                            <p className="text-sm text-slate-200 leading-relaxed">
                                {activeLayer.desc}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Sectors Grid */}
                <div className="mb-16">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                            Turnkey Autonomy for Every Critical Industry
                        </h3>
                        <p className="text-slate-300 mt-2 text-sm">
                            Our pre-trained edge AI models automatically parse raw sensor data into actionable industry-specific insights.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {SECTORS.map((sector, idx) => (
                            <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 hover:border-slate-700 transition-all flex flex-col justify-between group">
                                <div>
                                    <h4 className="text-lg font-extrabold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                                        {sector.title}
                                    </h4>
                                    <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                                        {sector.desc}
                                    </p>

                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {sector.tags.map((t, i) => (
                                            <span key={i} className="text-[11px] font-['JetBrains_Mono'] bg-slate-950 border border-slate-800 px-2.5 py-1 rounded-lg text-slate-400">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-8">
                                    <button
                                        onClick={() => onOpenDeployModal(`Solution Inquiry: ${sector.title}`)}
                                        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs uppercase tracking-wider font-['JetBrains_Mono'] transition-all border border-slate-700 cursor-pointer"
                                    >
                                        <span>Request {sector.title} Overview</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
