import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FleetShowcase } from './components/FleetShowcase';
import { MissionPlanner } from './components/MissionPlanner';
import { LiveTelemetry } from './components/LiveTelemetry';
import { Solutions } from './components/Solutions';
import { Pricing } from './components/Pricing';
import { AboutCareers } from './components/AboutCareers';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { Bot } from 'lucide-react';

export function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalPrefill, setModalPrefill] = useState('');
    const [activeTab, setActiveTab] = useState('home');

    const handleOpenDeployModal = (prefillData?: string) => {
        setModalPrefill(prefillData || '');
        setIsModalOpen(true);
    };

    const handleExploreFleet = () => {
        setActiveTab('fleet');
        const element = document.getElementById('fleet');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-[#0b0f17] text-slate-100 flex flex-col font-['Inter',sans-serif]">

            {/* Top Navigation Bar */}
            <Navbar
                onOpenDeployModal={handleOpenDeployModal}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />

            {/* Main Corporate Landing Pages & Views */}
            <main className="flex-1">
                <Hero
                    onOpenDeployModal={handleOpenDeployModal}
                    onExploreFleet={handleExploreFleet}
                />

                <FleetShowcase
                    onOpenDeployModal={handleOpenDeployModal}
                />

                <MissionPlanner
                    onOpenDeployModal={handleOpenDeployModal}
                />

                <LiveTelemetry
                    onOpenDeployModal={handleOpenDeployModal}
                />

                <Solutions
                    onOpenDeployModal={handleOpenDeployModal}
                />

                <Pricing
                    onOpenDeployModal={handleOpenDeployModal}
                />

                <AboutCareers
                    onOpenDeployModal={handleOpenDeployModal}
                />
            </main>

            {/* Corporate Footer */}
            <Footer
                onOpenDeployModal={handleOpenDeployModal}
                setActiveTab={setActiveTab}
            />

            {/* Interactive Booking & AI Dispatch Modal */}
            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                prefillData={modalPrefill}
            />

            {/* Floating Action Button: Ask TerraBot AI Dispatcher */}
            <button
                onClick={() => handleOpenDeployModal('TerraBot Live FaaS Consultation')}
                className="fixed bottom-6 right-6 z-40 bg-slate-900/90 hover:bg-slate-900 border border-emerald-500/50 hover:border-emerald-400 text-white rounded-2xl px-5 py-3.5 shadow-2xl backdrop-blur-xl flex items-center gap-3 group transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:animate-bounce">
                    <Bot className="w-5 h-5" />
                </div>
                <div className="text-left font-['JetBrains_Mono']">
                    <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">LIVE AI ASSISTANT</div>
                    <div className="text-xs font-bold text-white tracking-tight">Ask TerraBot Dispatcher</div>
                </div>
            </button>

        </div>
    );
}

export default App;
