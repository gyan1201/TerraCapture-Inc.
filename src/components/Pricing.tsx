import React, { useState } from 'react';
import { PRICING_TIERS, FAQ_DATA } from '../data/mockData';
import { DollarSign, CheckCircle2, ChevronDown, ChevronUp, HelpCircle, Calculator } from 'lucide-react';

interface PricingProps {
    onOpenDeployModal: (tierInterest?: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenDeployModal }) => {
    const [calcSqKm, setCalcSqKm] = useState<number>(200);
    const [calcFrequency, setCalcFrequency] = useState<'on-demand' | 'monthly'>('monthly');
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    // Dynamic cost calculation
    const calculateDynamicCost = () => {
        if (calcFrequency === 'on-demand') {
            return calcSqKm * 12;
        } else {
            // monthly base $4,800 covers 500 sq km, above that is $8/sq km
            if (calcSqKm <= 500) return 4800;
            return 4800 + ((calcSqKm - 500) * 8);
        }
    };

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <section id="pricing" className="py-24 bg-[#0d131f] border-t border-slate-800/80 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-4 font-['JetBrains_Mono']">
                        <DollarSign className="w-4 h-4" />
                        <span>Fleet-as-a-Service (FaaS) Pricing</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                        Transparent On-Demand & Enterprise Volumetric Tiers
                    </h2>
                    <p className="text-slate-300 mt-4 text-base leading-relaxed">
                        Deploy the world's most advanced autonomous fleet without owning a single piece of hardware or managing flight compliance. Flexible on-demand dispatch or persistent dedicated allocation.
                    </p>
                </div>

                {/* Interactive Volumetric Calculator */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl max-w-4xl mx-auto mb-24">
                    <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-800">
                        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                            <Calculator className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-extrabold text-white tracking-tight">FaaS Interactive Budget Estimator</h3>
                            <p className="text-xs text-slate-400 font-['JetBrains_Mono'] mt-1">Calculate volume discounts for recurring enterprise scans</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="text-sm font-bold text-slate-300 font-['JetBrains_Mono'] uppercase">
                                        Requested Scan Area
                                    </label>
                                    <span className="text-emerald-400 font-extrabold text-lg font-['JetBrains_Mono']">
                                        {calcSqKm} sq km
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min="50"
                                    max="3000"
                                    step="50"
                                    value={calcSqKm}
                                    onChange={(e) => setCalcSqKm(Number(e.target.value))}
                                    className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer h-2"
                                />
                                <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-['JetBrains_Mono']">
                                    <span>50 sq km</span>
                                    <span>1,500 sq km</span>
                                    <span>3,000 sq km</span>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-bold text-slate-300 font-['JetBrains_Mono'] uppercase block mb-3">
                                    Commitment Model
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setCalcFrequency('on-demand')}
                                        className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${calcFrequency === 'on-demand'
                                                ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-md'
                                                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                                            }`}
                                    >
                                        <div className="font-bold text-xs">On-Demand Pass</div>
                                        <div className="text-[10px] text-slate-500 mt-1 font-['JetBrains_Mono']">Pay per sq km ($12)</div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setCalcFrequency('monthly')}
                                        className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${calcFrequency === 'monthly'
                                                ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-md'
                                                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                                            }`}
                                    >
                                        <div className="font-bold text-xs">Monthly Pass</div>
                                        <div className="text-[10px] text-slate-500 mt-1 font-['JetBrains_Mono']">Includes 500 sq km base</div>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Price Output */}
                        <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col justify-between h-full">
                            <div>
                                <div className="text-xs text-slate-400 font-['JetBrains_Mono'] uppercase">Estimated FaaS Package Cost</div>
                                <div className="text-4xl font-extrabold text-white font-['JetBrains_Mono'] mt-2">
                                    ${calculateDynamicCost().toLocaleString()}
                                    <span className="text-sm font-normal text-slate-400 ml-1">
                                        {calcFrequency === 'monthly' ? '/ month' : '/ single pass'}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                                    {calcFrequency === 'monthly'
                                        ? 'Includes priority tasking queue (<15 mins), raw API data streaming pipeline, and dedicated customer success specialist.'
                                        : 'Standard on-demand tasking queue (Est. 1-12 hours arrival) with standard dual-sensor payload selection.'}
                                </p>
                            </div>

                            <div className="pt-6">
                                <button
                                    onClick={() => onOpenDeployModal(`Custom Budget Plan: ${calcSqKm} sq km (${calcFrequency}). Est: $${calculateDynamicCost()}`)}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold text-sm transition-all hover:shadow-lg hover:shadow-emerald-500/30 cursor-pointer"
                                >
                                    Lock In This Volumetric Rate
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Core Pricing Packages Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {PRICING_TIERS.map((tier, idx) => (
                        <div
                            key={idx}
                            className={`bg-slate-900/60 border rounded-3xl p-8 flex flex-col justify-between transition-all relative ${tier.popular
                                    ? 'border-emerald-500/80 shadow-2xl shadow-emerald-500/10 bg-slate-900'
                                    : 'border-slate-800 hover:border-slate-700'
                                }`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 px-4 py-1 rounded-full text-xs font-bold font-['JetBrains_Mono'] shadow-lg">
                                    MOST POPULAR ENTERPRISE CHOICE
                                </div>
                            )}

                            <div>
                                <h3 className="text-2xl font-extrabold text-white tracking-tight">{tier.name}</h3>
                                <p className="text-xs text-slate-300 mt-2 leading-relaxed h-12">{tier.desc}</p>

                                <div className="my-6 py-6 border-y border-slate-800">
                                    <div className="text-3xl font-extrabold text-white font-['JetBrains_Mono'] tracking-tight">
                                        {tier.price}
                                    </div>
                                    <div className="text-xs text-slate-400 mt-1 font-['JetBrains_Mono']">
                                        {tier.subPrice}
                                    </div>
                                </div>

                                <div className="space-y-3.5">
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest font-['JetBrains_Mono'] mb-2">
                                        Included Package Features
                                    </div>
                                    {tier.features.map((feat, i) => (
                                        <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                            <span className="leading-relaxed">{feat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-8">
                                <button
                                    onClick={() => onOpenDeployModal(`Tier Selection: ${tier.name}`)}
                                    className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all cursor-pointer shadow-md ${tier.popular
                                            ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 hover:shadow-lg hover:shadow-emerald-500/30'
                                            : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                                        }`}
                                >
                                    {tier.ctaText}
                                </button>
                            </div>

                        </div>
                    ))}
                </div>

                {/* FAQ Section */}
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-widest font-['JetBrains_Mono'] mb-2">
                            <HelpCircle className="w-4 h-4" />
                            <span>Have Questions?</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                            Frequently Asked Questions
                        </h3>
                    </div>

                    <div className="space-y-4">
                        {FAQ_DATA.map((faq, index) => {
                            const isOpen = openFaq === index;
                            return (
                                <div key={index} className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden transition-colors hover:border-slate-700">
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                                    >
                                        <span className="font-bold text-base text-white tracking-tight">{faq.q}</span>
                                        {isOpen ? (
                                            <ChevronUp className="w-5 h-5 text-emerald-400 shrink-0" />
                                        ) : (
                                            <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                                        )}
                                    </button>

                                    {isOpen && (
                                        <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-slate-800/60 pt-4 animate-fadeIn">
                                            {faq.a}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
};
