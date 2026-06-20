import React, { useState, useEffect } from 'react';
import { Globe, Send, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface FooterProps {
    onOpenDeployModal: (topic?: string) => void;
    setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDeployModal, setActiveTab }) => {
    const [newsEmail, setNewsEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);
    const [currentTime, setCurrentTime] = useState('');

    useEffect(() => {
        const updateClock = () => {
            const d = new Date();
            setCurrentTime(d.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
        };
        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        setSubscribed(true);
    };

    const scrollToSection = (id: string) => {
        setActiveTab(id);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-sm relative overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

                    {/* Brand Col */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="relative flex items-center justify-center w-11 h-11 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                                <Globe className="w-6 h-6 text-emerald-400 animate-spin-slow" />
                            </div>
                            <div>
                                <div className="flex items-center gap-1.5">
                                    <span className="font-extrabold text-xl tracking-tight text-white font-['JetBrains_Mono']">TerraCapture</span>
                                    <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-['JetBrains_Mono'] px-1.5 py-0.5 rounded font-bold">INC</span>
                                </div>
                                <p className="text-[11px] text-slate-500 font-medium tracking-wider uppercase font-['JetBrains_Mono']">Autonomous World Data</p>
                            </div>
                        </div>

                        <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
                            TerraCapture Inc. operates the world's largest synchronized fleet of autonomous data collection vehicles, drones, robots, and satellites — available on-demand for any organization needing physical world data from any location on Earth.
                        </p>

                        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl max-w-sm space-y-2">
                            <div className="flex items-center gap-2 text-xs text-white font-['JetBrains_Mono'] font-bold">
                                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                <span>ACTIVE SYSTEM TIMESTAMP</span>
                            </div>
                            <div className="text-xs text-emerald-400 font-['JetBrains_Mono'] font-bold">
                                {currentTime || '2026-03-24 14:02:11 UTC'}
                            </div>
                        </div>
                    </div>

                    {/* Links Col 1 */}
                    <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider font-['JetBrains_Mono'] mb-4">
                            System Architecture
                        </h4>
                        <ul className="space-y-3.5 text-xs font-medium">
                            <li><button onClick={() => scrollToSection('fleet')} className="hover:text-emerald-400 transition-colors cursor-pointer">AeroScout V3 Drones</button></li>
                            <li><button onClick={() => scrollToSection('fleet')} className="hover:text-emerald-400 transition-colors cursor-pointer">EchoSat-9 SAR Satellites</button></li>
                            <li><button onClick={() => scrollToSection('fleet')} className="hover:text-emerald-400 transition-colors cursor-pointer">RoverX Alpha Crawlers</button></li>
                            <li><button onClick={() => scrollToSection('fleet')} className="hover:text-emerald-400 transition-colors cursor-pointer">HydroGlide Probes</button></li>
                            <li><button onClick={() => scrollToSection('telemetry')} className="hover:text-emerald-400 transition-colors cursor-pointer">Global Telemetry Mesh</button></li>
                            <li><button onClick={() => scrollToSection('planner')} className="hover:text-emerald-400 transition-colors cursor-pointer">FaaS Mission Planner</button></li>
                        </ul>
                    </div>

                    {/* Links Col 2 */}
                    <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider font-['JetBrains_Mono'] mb-4">
                            Target Solutions
                        </h4>
                        <ul className="space-y-3.5 text-xs font-medium">
                            <li><button onClick={() => scrollToSection('solutions')} className="hover:text-emerald-400 transition-colors cursor-pointer">Climate & Carbon Auditing</button></li>
                            <li><button onClick={() => scrollToSection('solutions')} className="hover:text-emerald-400 transition-colors cursor-pointer">Mining Structural Stability</button></li>
                            <li><button onClick={() => scrollToSection('solutions')} className="hover:text-emerald-400 transition-colors cursor-pointer">Offshore Grid Inspection</button></li>
                            <li><button onClick={() => scrollToSection('solutions')} className="hover:text-emerald-400 transition-colors cursor-pointer">Disaster Relief Swarms</button></li>
                            <li><button onClick={() => scrollToSection('solutions')} className="hover:text-emerald-400 transition-colors cursor-pointer">Maritime Defense Tracking</button></li>
                            <li><button onClick={() => scrollToSection('pricing')} className="hover:text-emerald-400 transition-colors cursor-pointer">Enterprise FaaS Pricing</button></li>
                        </ul>
                    </div>

                    {/* Links Col 3 & Newsletter */}
                    <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider font-['JetBrains_Mono'] mb-4">
                            Satellite Tasking Alerts
                        </h4>
                        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                            Subscribe to receive weekly orbital pass schedules, open-source disaster relief datasets, and hardware rollout announcements.
                        </p>

                        {subscribed ? (
                            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-['JetBrains_Mono'] font-bold flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                <span>Subscribed to secure telemetry feed!</span>
                            </div>
                        ) : (
                            <form onSubmit={handleSubscribe} className="space-y-2">
                                <input
                                    type="email"
                                    required
                                    value={newsEmail}
                                    onChange={(e) => setNewsEmail(e.target.value)}
                                    placeholder="enter.email@agency.gov"
                                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors font-['JetBrains_Mono']"
                                />
                                <button
                                    type="submit"
                                    className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all border border-slate-700 flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    <Send className="w-3.5 h-3.5 text-emerald-400" />
                                    <span>Subscribe to Dispatch Feed</span>
                                </button>
                            </form>
                        )}

                        <div className="mt-8 pt-6 border-t border-slate-800">
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-['JetBrains_Mono'] mb-3">
                                Global Engineering Hubs
                            </h4>
                            <p className="text-xs text-slate-400 font-['JetBrains_Mono'] leading-relaxed">
                                Seattle • Denver • Austin <br />
                                <button onClick={() => onOpenDeployModal('General Contact / HQ Inquiry')} className="text-emerald-400 hover:underline cursor-pointer">Contact Mission Dispatch</button>
                            </p>
                        </div>
                    </div>

                </div>

                {/* Legal & Copyright */}
                <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-['JetBrains_Mono']">
                    <div>
                        © 2026 TerraCapture Inc. All rights reserved.
                    </div>
                    <div className="flex flex-wrap gap-4 text-center sm:text-right">
                        <button onClick={() => onOpenDeployModal('Privacy & Cloud Isolation Policy')} className="hover:text-slate-400 cursor-pointer">Privacy & Data Enclave Policy</button>
                        <span>•</span>
                        <button onClick={() => onOpenDeployModal('Global FaaS Terms of Deployment')} className="hover:text-slate-400 cursor-pointer">Terms of Autonomous Tasking</button>
                        <span>•</span>
                        <button onClick={() => onOpenDeployModal('Automated UTM Airspace Deconfliction API')} className="hover:text-slate-400 cursor-pointer">UTM Security Charter</button>
                    </div>
                </div>

            </div>
        </footer>
    );
};
