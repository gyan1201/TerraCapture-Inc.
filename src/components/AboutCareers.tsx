import React from 'react';
import { CAREER_POSITIONS } from '../data/mockData';
import { Users, Briefcase, Globe2, Leaf, ShieldAlert, ArrowUpRight } from 'lucide-react';

interface AboutCareersProps {
    onOpenDeployModal: (jobInterest?: string) => void;
}

export const AboutCareers: React.FC<AboutCareersProps> = ({ onOpenDeployModal }) => {
    return (
        <section id="about" className="py-24 bg-[#0b0f17] border-t border-slate-800/80 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-4 font-['JetBrains_Mono']">
                        <Users className="w-4 h-4" />
                        <span>Company & Values</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                        Decoding the Physical World
                    </h2>
                    <p className="text-slate-300 mt-4 text-base leading-relaxed">
                        Founded by elite alumni from global space agencies and autonomous robotics laboratories, TerraCapture Inc. was built on a simple premise: physical world data should be as instant and easy to query as a database.
                    </p>
                </div>

                {/* Brand Highlights Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">

                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl flex flex-col justify-between">
                        <div>
                            <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                                <Globe2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white tracking-tight">Zero Hardware Overhead for Clients</h3>
                            <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                                By maintaining a persistent, globally distributed fleet, we remove the multi-million dollar capital expenditure of purchasing sensors, maintaining aerospace hardware, and filing regulatory compliance.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-slate-800/80 text-xs text-emerald-400 font-['JetBrains_Mono'] font-bold">
                            🌐 True Fleet-as-a-Service architecture
                        </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl flex flex-col justify-between">
                        <div>
                            <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                                <Leaf className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white tracking-tight">100% Carbon-Neutral Network</h3>
                            <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                                Our automated drone and rover charging hubs operate entirely on localized solar micro-grids and advanced hydrogen fuel cells. Our HydroGlide marine probes run infinitely on natural wave energy.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-slate-800/80 text-xs text-emerald-400 font-['JetBrains_Mono'] font-bold">
                            🌱 Verified Sustainable Operations
                        </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl flex flex-col justify-between">
                        <div>
                            <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                                <ShieldAlert className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white tracking-tight">Pro-Bono Disaster Relief Pledge</h3>
                            <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                                When catastrophic earthquakes, tsunamis, or mega-fires strike, TerraCapture automatically routes orbital and aerial swarms to provide relief agencies with immediate, unthrottled zero-cost topographic data.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-slate-800/80 text-xs text-emerald-400 font-['JetBrains_Mono'] font-bold">
                            🛡️ Official UN & Red Cross Partner
                        </div>
                    </div>

                </div>

                {/* Global HQ & Offices Info */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 lg:p-12 mb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-6 space-y-6">
                        <div className="text-xs font-bold text-emerald-400 font-['JetBrains_Mono'] uppercase tracking-widest">
                            GLOBAL COMMAND CENTERS
                        </div>
                        <h3 className="text-3xl font-extrabold text-white tracking-tight">
                            State-of-the-Art Operations Across 3 Continents
                        </h3>
                        <p className="text-slate-300 leading-relaxed text-base">
                            While our vehicles operate fully autonomously, our human mission dispatchers, AI research scientists, and hardware engineers collaborate across three tier-1 global engineering hubs.
                        </p>
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                            <div>
                                <div className="font-extrabold text-white font-['JetBrains_Mono'] text-base">Seattle, WA</div>
                                <div className="text-xs text-slate-400 mt-0.5">Core AI & Flight SLAM</div>
                            </div>
                            <div>
                                <div className="font-extrabold text-white font-['JetBrains_Mono'] text-base">Denver, CO</div>
                                <div className="text-xs text-slate-400 mt-0.5">Orbital SAR Command</div>
                            </div>
                            <div>
                                <div className="font-extrabold text-white font-['JetBrains_Mono'] text-base">Austin, TX</div>
                                <div className="text-xs text-slate-400 mt-0.5">Rover/Marine Hardware</div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-6">
                        <div className="relative rounded-2xl overflow-hidden aspect-video border border-slate-800 shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1000"
                                alt="TerraCapture Global Headquarters"
                                className="w-full h-full object-cover opacity-85"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                        </div>
                    </div>
                </div>

                {/* Careers Section */}
                <div>
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-widest font-['JetBrains_Mono'] mb-2">
                                <Briefcase className="w-4 h-4" />
                                <span>Join the Fleet Pioneers</span>
                            </div>
                            <h3 className="text-3xl font-extrabold text-white tracking-tight">
                                Open Engineering & AI Roles
                            </h3>
                            <p className="text-slate-300 mt-2 text-base">
                                We are always seeking world-class perception scientists, orbital flight dynamics controllers, and robotics engineers.
                            </p>
                        </div>
                        <div className="text-xs text-slate-400 font-['JetBrains_Mono'] bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl">
                            ⚡ Full Relocation & Generous Equity Packages
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {CAREER_POSITIONS.map((job, idx) => (
                            <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 hover:border-slate-700 transition-all flex flex-col justify-between group">
                                <div>
                                    <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
                                        <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full font-['JetBrains_Mono']">
                                            {job.dept}
                                        </span>
                                        <span className="text-xs text-slate-400 font-['JetBrains_Mono']">
                                            {job.location} • {job.type}
                                        </span>
                                    </div>

                                    <h4 className="text-xl font-extrabold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                                        {job.title}
                                    </h4>
                                    <p className="text-slate-300 text-xs mt-3 leading-relaxed">
                                        {job.reqs}
                                    </p>
                                </div>

                                <div className="pt-8">
                                    <button
                                        onClick={() => onOpenDeployModal(`Job Application: ${job.title} (${job.location})`)}
                                        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs uppercase tracking-wider font-['JetBrains_Mono'] transition-all border border-slate-700 cursor-pointer shadow-md"
                                    >
                                        <span>Submit Application</span>
                                        <ArrowUpRight className="w-4 h-4 text-emerald-400" />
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
