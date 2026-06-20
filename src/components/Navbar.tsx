import React, { useState, useEffect } from 'react';
import { Globe, ChevronRight, Menu, X, Rocket } from 'lucide-react';

interface NavbarProps {
    onOpenDeployModal: (presetName?: string) => void;
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDeployModal, activeTab, setActiveTab }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { id: 'home', label: 'Overview' },
        { id: 'fleet', label: 'The Autonomous Fleet' },
        { id: 'planner', label: 'Mission Planner' },
        { id: 'telemetry', label: 'Live Telemetry' },
        { id: 'solutions', label: 'Solutions & Sensor Array' },
        { id: 'pricing', label: 'FaaS Pricing' },
        { id: 'about', label: 'Company & Careers' },
    ];

    const handleNavClick = (id: string) => {
        setActiveTab(id);
        setMobileMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0b0f17]/90 backdrop-blur-md border-b border-slate-800/80 shadow-xl' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo & Status */}
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => handleNavClick('home')}
                            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
                        >
                            <div className="relative flex items-center justify-center w-11 h-11 bg-emerald-500/10 border border-emerald-500/30 rounded-xl group-hover:border-emerald-500 transition-colors">
                                <Globe className="w-6 h-6 text-emerald-400 animate-pulse" />
                                <div className="absolute inset-0 rounded-xl bg-emerald-500/10 group-hover:animate-ping opacity-20 transition-all"></div>
                            </div>
                            <div>
                                <div className="flex items-center gap-1.5">
                                    <span className="font-extrabold text-xl tracking-tight text-white font-['JetBrains_Mono']">TerraCapture</span>
                                    <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-['JetBrains_Mono'] px-1.5 py-0.5 rounded font-bold">INC</span>
                                </div>
                                <p className="text-[11px] text-slate-400 font-medium tracking-wider uppercase font-['JetBrains_Mono']">Autonomous World Data</p>
                            </div>
                        </button>

                        {/* Live Fleet Ticker */}
                        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                            <span className="font-['JetBrains_Mono'] font-medium">Global Grid: <strong className="text-emerald-400">67,352 Units Online</strong></span>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden xl:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-xl border border-slate-800">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${activeTab === item.id
                                        ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* CTA Action */}
                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={() => onOpenDeployModal()}
                            className="relative group overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98]"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                            <div className="relative flex items-center gap-2">
                                <Rocket className="w-4 h-4 text-slate-950" />
                                <span>Deploy Fleet Mission</span>
                                <ChevronRight className="w-4 h-4 text-slate-950 -ml-1 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="xl:hidden flex items-center">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 text-slate-400 hover:text-white focus:outline-none"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>

                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            {mobileMenuOpen && (
                <div className="xl:hidden bg-[#0d131f] border-b border-slate-800 px-4 pt-2 pb-6 space-y-2 animate-fadeIn">
                    <div className="flex items-center gap-2 px-3 py-2 mb-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="font-['JetBrains_Mono']">67,352 Units Online Across 4 Sectors</span>
                    </div>
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === item.id
                                    ? 'bg-emerald-500 text-slate-950 font-bold'
                                    : 'text-slate-300 hover:bg-slate-800/80'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                    <div className="pt-2">
                        <button
                            onClick={() => { setMobileMenuOpen(false); onOpenDeployModal(); }}
                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold px-5 py-3 rounded-xl text-sm shadow-lg"
                        >
                            <Rocket className="w-4 h-4" />
                            <span>Deploy Fleet Mission</span>
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};
