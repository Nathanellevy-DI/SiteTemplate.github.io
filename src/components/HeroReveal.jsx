import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, GripVertical } from 'lucide-react';

export default function HeroReveal() {
    const [sliderPos, setSliderPos] = useState(50);
    const containerRef = useRef(null);
    const isDragging = useRef(false);

    const handleMove = useCallback((clientX) => {
        if (!containerRef.current || !isDragging.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = clientX - rect.left;
        const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
        setSliderPos(pct);
    }, []);

    const handleMouseDown = () => { isDragging.current = true; };
    const handleMouseUp = () => { isDragging.current = false; };

    useEffect(() => {
        const onMove = (e) => handleMove(e.clientX);
        const onTouchMove = (e) => handleMove(e.touches[0].clientX);
        const onUp = () => { isDragging.current = false; };

        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
        window.addEventListener('touchmove', onTouchMove, { passive: true });
        window.addEventListener('touchend', onUp);
        return () => {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onUp);
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('touchend', onUp);
        };
    }, [handleMove]);

    return (
        <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
            {/* Before/After Container */}
            <div
                ref={containerRef}
                className="absolute inset-0 reveal-slider"
                onMouseDown={handleMouseDown}
                onTouchStart={handleMouseDown}
            >
                {/* AFTER Image (full background) */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80"
                        alt="Premium result"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/60 via-transparent to-[#1a1a1a]" />
                </div>

                {/* BEFORE Image (clipped) */}
                <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&q=80"
                        alt="Original state"
                        className="w-full h-full object-cover"
                        style={{ filter: 'saturate(0.5) brightness(0.7)' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/60 via-transparent to-[#1a1a1a]" />
                    {/* Before Label */}
                    <div className="absolute top-28 left-8 px-4 py-2 glass rounded-full text-sm font-semibold text-white/80 z-20">
                        BEFORE
                    </div>
                </div>

                {/* After Label */}
                <div className="absolute top-28 right-8 px-4 py-2 glass rounded-full text-sm font-semibold text-[#ff6b00] z-20">
                    AFTER
                </div>

                {/* Slider Handle */}
                <div
                    className="absolute top-0 bottom-0 z-20 flex items-center justify-center"
                    style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
                >
                    <div className="w-0.5 h-full bg-white/40" />
                    <div className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-[#ff6b00] to-[#e05e00] flex items-center justify-center shadow-2xl orange-glow cursor-grab active:cursor-grabbing">
                        <GripVertical size={20} className="text-white" />
                    </div>
                </div>
            </div>

            {/* Hero Content Overlay */}
            <div className="absolute inset-0 z-10 flex items-center pointer-events-none">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-2xl"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full mb-6"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse" />
                            <span className="text-xs font-semibold tracking-widest text-white/80 uppercase">
                                Premium Services
                            </span>
                        </motion.div>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-6">
                            <span className="block text-white">TRANSFORM</span>
                            <span className="block gradient-text">YOUR VISION</span>
                        </h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            className="text-base sm:text-lg text-white/60 max-w-lg mb-8 leading-relaxed"
                        >
                            Experience the difference that precision and quality make.
                            Drag the slider to see the transformation.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1 }}
                            className="flex flex-wrap gap-4 pointer-events-auto"
                        >
                            <a
                                href="#estimate"
                                className="group inline-flex items-center gap-2 px-7 py-4 bg-gradient-to-r from-[#ff6b00] to-[#e05e00] text-white font-bold rounded-full hover:shadow-[0_0_40px_rgba(255,107,0,0.5)] transition-all duration-300"
                            >
                                Get Started
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="#services"
                                className="inline-flex items-center gap-2 px-7 py-4 glass text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
                            >
                                Learn More
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1"
                >
                    <div className="w-1 h-2 bg-[#ff6b00] rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
}
