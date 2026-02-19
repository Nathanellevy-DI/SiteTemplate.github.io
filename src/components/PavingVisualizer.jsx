import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Diamond, Sparkles, Box } from 'lucide-react';

const options = [
    {
        id: 'opt1',
        name: 'Configuration A',
        icon: Layers,
        description: 'The standard configuration for general purpose use cases. Balanced performance and efficiency.',
        features: ['Standard Tier', 'Balanced', 'Cost Effective'],
        color: '#ff6b00',
    },
    {
        id: 'opt2',
        name: 'Configuration B',
        icon: Diamond,
        description: 'Enhanced capabilities for demanding workflows. Adds extra layers of reliability and speed.',
        features: ['Pro Tier', 'High Speed', 'Priority Support'],
        color: '#3b82f6',
    },
    {
        id: 'opt3',
        name: 'Configuration C',
        icon: Sparkles,
        description: 'The ultimate solution with all features unlocked. Maximum performance and unlimited scale.',
        features: ['Enterprise Tier', 'Unlimited', 'Dedicated Agent'],
        color: '#10b981',
    },
    {
        id: 'opt4',
        name: 'Configuration D',
        icon: Box,
        description: 'A custom environment tailored to specific requirements. Fully modular and flexible.',
        features: ['Custom Tier', 'Flexible', 'Modular'],
        color: '#8b5cf6',
    },
];

export default function PavingVisualizer() {
    const [active, setActive] = useState(options[0]);

    return (
        <section id="visualizer" className="section-padding bg-[#1a1a1a] relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative">
                <div className="text-center mb-16">
                    <span className="text-[#ff6b00] font-bold tracking-widest text-xs uppercase mb-2 block">Interactive</span>
                    <h2 className="text-3xl md:text-5xl font-black text-white">
                        Explore <span className="gradient-text">Options</span>
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 items-stretch">
                    {/* Abstract Preview Panel */}
                    <motion.div
                        key={active.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        className="relative min-h-[400px] rounded-3xl glass overflow-hidden flex items-center justify-center p-12 border border-white/5"
                    >
                        {/* Dynamic Background Gradient */}
                        <div
                            className="absolute inset-0 opacity-20 transition-colors duration-700"
                            style={{ background: `radial-gradient(circle at center, ${active.color}, transparent 70%)` }}
                        />

                        <div className="relative z-10 text-center">
                            <motion.div
                                initial={{ scale: 0, rotate: -45 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                                className="w-32 h-32 rounded-3xl bg-white/5 flex items-center justify-center mx-auto mb-8 border border-white/10"
                            >
                                <active.icon size={64} style={{ color: active.color }} />
                            </motion.div>

                            <h3 className="text-3xl font-bold text-white mb-4">{active.name}</h3>
                            <p className="text-white/60 max-w-sm mx-auto mb-8 leading-relaxed">
                                {active.description}
                            </p>

                            <div className="flex justify-center gap-2">
                                {active.features.map(f => (
                                    <span key={f} className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold uppercase tracking-wider text-white/70 border border-white/5">
                                        {f}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Selector Grid */}
                    <div className="grid grid-cols-1 gap-4">
                        {options.map((opt) => {
                            const isActive = active.id === opt.id;
                            return (
                                <button
                                    key={opt.id}
                                    onClick={() => setActive(opt)}
                                    className={`group relative p-6 rounded-2xl border text-left transition-all duration-300 flex items-center gap-6 ${isActive
                                            ? 'bg-white/[0.08] border-[#ff6b00]/50 shadow-[0_0_20px_rgba(255,107,0,0.1)]'
                                            : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05]'
                                        }`}
                                >
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isActive ? 'bg-[#ff6b00] text-white' : 'bg-white/5 text-white/40 group-hover:text-white'
                                        }`}>
                                        <opt.icon size={20} />
                                    </div>

                                    <div>
                                        <h4 className={`font-bold text-lg ${isActive ? 'text-white' : 'text-white/70 group-hover:text-white'}`}>
                                            {opt.name}
                                        </h4>
                                        <p className="text-sm text-white/30 line-clamp-1">
                                            {opt.description}
                                        </p>
                                    </div>

                                    {isActive && (
                                        <div className="absolute right-6 w-2 h-2 rounded-full bg-[#ff6b00] shadow-[0_0_10px_#ff6b00]" />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
