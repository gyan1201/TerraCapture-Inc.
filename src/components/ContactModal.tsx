import React, { useState, useEffect } from 'react';
import { X, Send, Bot } from 'lucide-react';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
    prefillData?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, prefillData }) => {
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (prefillData) {
            setMessage(prefillData);
        }
    }, [prefillData]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <div className="bg-[#0d131f] border border-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-6 border-b border-slate-800/80">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                            <Bot className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white tracking-tight">Deploy Fleet</h3>
                            <p className="text-xs text-slate-400 font-['JetBrains_Mono']">TerraBot Dispatcher</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-['JetBrains_Mono'] mb-2">
                                Deployment Inquiry
                            </label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                rows={4}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-600"
                                placeholder="Describe your mission requirements..."
                            />
                        </div>
                    </div>
                </div>
                <div className="p-6 border-t border-slate-800/80 bg-slate-900/30">
                    <button
                        onClick={() => {
                            console.log('Sending inquiry:', message);
                            onClose();
                        }}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold text-sm transition-all hover:shadow-lg hover:shadow-emerald-500/30 flex items-center justify-center gap-2"
                    >
                        <Send className="w-4 h-4" />
                        <span>Send Request to Dispatch</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
