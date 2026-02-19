import { motion } from 'framer-motion';
import { Shield, ClipboardCheck, Hammer, Sparkles, ArrowRight } from 'lucide-react';
import FloatingGlassNav from './components/FloatingGlassNav';
import Hero from './components/Hero';
import PavingVisualizer from './components/PavingVisualizer';
import BentoServices from './components/BentoServices';
import InstantEstimateWizard from './components/InstantEstimateWizard';
import Footer from './components/Footer';

/* ───────── Process Section ───────── */
const processSteps = [
    { step: '01', title: 'Discovery', description: 'Define the scope and requirements.', icon: ClipboardCheck },
    { step: '02', title: 'Strategy', description: 'Develop a comprehensive plan.', icon: Shield },
    { step: '03', title: 'Development', description: 'Build and refine the solution.', icon: Hammer },
    { step: '04', title: 'Launch', description: 'Deploy and monitor performance.', icon: Sparkles },
];

function Process() {
    return (
        <section id="process" className="section-padding bg-[#1a1a1a] relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[#ff6b00] font-bold tracking-widest text-xs uppercase mb-2 block">Workflow</span>
                    <h2 className="text-3xl md:text-5xl font-black text-white">
                        Simple <span className="gradient-text">Streamlined Process</span>
                    </h2>
                </div>
                <div className="grid md:grid-cols-4 gap-6">
                    {processSteps.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative p-6 glass rounded-2xl border border-white/5 hover:border-[#ff6b00]/30 transition-colors group"
                            >
                                <div className="text-[#ff6b00]/20 text-6xl font-black absolute top-2 right-4 select-none pointer-events-none">{item.step}</div>
                                <div className="w-12 h-12 rounded-xl bg-[#ff6b00]/10 flex items-center justify-center mb-4 text-[#ff6b00]">
                                    <Icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-white/50 text-sm">{item.description}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    );
}

/* ───────── Stats ───────── */
const stats = [
    { value: '10k+', label: 'Active Users' },
    { value: '99.9%', label: 'Uptime' },
    { value: '24/7', label: 'Support' },
    { value: '50+', label: 'Integrations' },
];

function Stats() {
    return (
        <section className="bg-[#111] py-12 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((s, i) => (
                    <div key={i} className="text-center">
                        <div className="text-4xl font-black text-white mb-1">{s.value}</div>
                        <div className="text-[#ff6b00] text-xs font-bold uppercase tracking-widest">{s.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default function App() {
    return (
        <div className="min-h-screen bg-[#1a1a1a] text-white font-sans selection:bg-[#ff6b00] selection:text-white">
            <FloatingGlassNav />
            <Hero />
            <Stats />
            <BentoServices />
            <PavingVisualizer />
            <Process />
            <InstantEstimateWizard />
            <Footer />
        </div>
    );
}
