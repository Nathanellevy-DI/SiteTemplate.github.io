import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#1a1a1a]">
            {/* Abstract Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[#ff6b00]/10 blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#ff6b00]/5 blur-[100px]" />

                {/* Animated Particles/Grid */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 mx-auto"
                    >
                        <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse" />
                        <span className="text-xs font-bold tracking-widest text-[#ff6b00] uppercase">
                            Premium Template v2.0
                        </span>
                    </motion.div>

                    <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight mb-8">
                        <span className="block text-white mb-2">Build Your</span>
                        <span className="block gradient-text">Next Project</span>
                    </h1>

                    <p className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
                        A clean, modern, and high-performance React template.
                        Designed to scale with your vision, minus the clutter.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="group relative px-8 py-4 bg-gradient-to-r from-[#ff6b00] to-[#e05e00] text-white font-bold rounded-full transition-all hover:shadow-[0_0_40px_rgba(255,107,0,0.4)] hover:scale-105 active:scale-95">
                            <span className="flex items-center gap-2">
                                Get Started
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                        <button className="group px-8 py-4 glass text-white font-semibold rounded-full hover:bg-white/10 transition-all active:scale-95">
                            <span className="flex items-center gap-2">
                                View Documentation
                                <ChevronRight size={20} className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                            </span>
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Bottom Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1a1a1a] to-transparent pointer-events-none" />
        </section>
    );
}
