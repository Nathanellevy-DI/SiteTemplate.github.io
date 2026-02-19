import { motion } from 'framer-motion';
import { Blocks, Route, Droplets, BrickWall, ArrowUpRight } from 'lucide-react';

const services = [
    {
        title: 'Core Feature',
        description: 'The main value proposition of your product or service. Highlight what makes it essential.',
        icon: Blocks,
        span: 'md:col-span-2 md:row-span-2',
        gradient: 'from-[#ff6b00]/20 to-transparent',
    },
    {
        title: 'Efficiency',
        description: 'Optimized performance for speed and reliability.',
        icon: Route,
        span: 'md:col-span-1 md:row-span-1',
        gradient: 'from-blue-500/10 to-transparent',
    },
    {
        title: 'Security',
        description: 'Enterprise-grade protection for your data.',
        icon: Droplets,
        span: 'md:col-span-1 md:row-span-1',
        gradient: 'from-emerald-500/10 to-transparent',
    },
    {
        title: 'Scalability',
        description: 'Built to grow with your needs, from startup to enterprise scale.',
        icon: BrickWall,
        span: 'md:col-span-2 md:row-span-1',
        gradient: 'from-purple-500/10 to-transparent',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function BentoServices() {
    return (
        <section id="services" className="section-padding bg-[#111111] relative">
            <div className="max-w-7xl mx-auto relative">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-[#ff6b00] font-bold tracking-widest text-xs uppercase mb-2 block">Features</span>
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                        Everything You <span className="gradient-text">Need</span>
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-4"
                >
                    {services.map((service, i) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={i}
                                variants={cardVariants}
                                whileHover={{ y: -5 }}
                                className={`${service.span} group relative overflow-hidden rounded-3xl glass p-8 flex flex-col justify-between hover:border-[#ff6b00]/30 transition-colors duration-500`}
                            >
                                {/* Abstract Gradient Background */}
                                <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${service.gradient} blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                                <div className="relative z-10">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-[#ff6b00] transition-colors duration-300">
                                        <Icon size={24} className="text-white/60 group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                                    <p className="text-white/50 text-sm leading-relaxed max-w-[90%]">
                                        {service.description}
                                    </p>
                                </div>

                                <div className="relative z-10 mt-8 flex justify-end">
                                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#ff6b00]/50 group-hover:bg-[#ff6b00]/10 transition-all">
                                        <ArrowUpRight size={18} className="text-white/30 group-hover:text-[#ff6b00] transition-colors" />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
