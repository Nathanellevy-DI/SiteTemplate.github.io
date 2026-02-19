import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Car, TreePine, Footprints, Building2,
    Layers, Diamond, Sparkles, Box,
    User, Phone, Mail, MapPin,
    ArrowRight, ArrowLeft, Check, Send,
} from 'lucide-react';

const projectTypes = [
    { id: 'type1', label: 'Category A', icon: Car },
    { id: 'type2', label: 'Category B', icon: TreePine },
    { id: 'type3', label: 'Category C', icon: Footprints },
    { id: 'type4', label: 'Commercial', icon: Building2 },
];

const materialTypes = [
    { id: 'mat1', label: 'Option 1', icon: Layers },
    { id: 'mat2', label: 'Option 2', icon: Diamond },
    { id: 'mat3', label: 'Option 3', icon: Sparkles },
    { id: 'mat4', label: 'Option 4', icon: Box },
];

const steps = [
    { title: 'Type', subtitle: 'What are you looking for?' },
    { title: 'Configuration', subtitle: 'Choose your preferred option.' },
    { title: 'Contact', subtitle: 'How can we reach you?' },
];

const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
};

export default function InstantEstimateWizard() {
    const [step, setStep] = useState(0);
    const [dir, setDir] = useState(1);
    const [project, setProject] = useState(null);
    const [material, setMaterial] = useState(null);
    const [contact, setContact] = useState({ name: '', phone: '', email: '', zip: '' });
    const [submitted, setSubmitted] = useState(false);

    const goNext = () => {
        if (step < 2) { setDir(1); setStep(step + 1); }
    };
    const goBack = () => {
        if (step > 0) { setDir(-1); setStep(step - 1); }
    };

    const canProceed = () => {
        if (step === 0) return project !== null;
        if (step === 1) return material !== null;
        if (step === 2) return contact.name && contact.phone && contact.email && contact.zip;
        return false;
    };

    const handleSubmit = () => {
        setSubmitted(true);
    };

    return (
        <section id="estimate" className="section-padding bg-[#1a1a1a] relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#ff6b00]/5 blur-[150px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#ff6b00]/3 blur-[120px] pointer-events-none" />

            <div className="max-w-3xl mx-auto relative">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-4 py-1.5 glass rounded-full text-xs font-semibold tracking-widest text-[#ff6b00] uppercase mb-4">
                        Get Started
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
                        Request a <span className="gradient-text">Quote</span>
                    </h2>
                    <p className="text-white/50 max-w-lg mx-auto">
                        Answer 3 quick questions and we'll get back to you with a custom proposal — no obligations.
                    </p>
                </motion.div>

                {/* Wizard Card */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="glass rounded-3xl p-6 sm:p-8 md:p-10"
                >
                    {submitted ? (
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 200 }}
                            className="text-center py-12"
                        >
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#ff6b00] to-[#e05e00] flex items-center justify-center mx-auto mb-6 orange-glow">
                                <Check size={36} className="text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3">Request Sent!</h3>
                            <p className="text-white/50 mb-6 max-w-sm mx-auto">
                                Thank you, {contact.name}! Our team will contact you within 24 hours.
                            </p>
                            <button
                                onClick={() => { setSubmitted(false); setStep(0); setProject(null); setMaterial(null); setContact({ name: '', phone: '', email: '', zip: '' }); }}
                                className="px-6 py-2.5 glass rounded-full text-white/70 hover:text-white text-sm font-medium transition-colors"
                            >
                                Start Over
                            </button>
                        </motion.div>
                    ) : (
                        <>
                            {/* Progress Bar */}
                            <div className="flex items-center gap-3 mb-8">
                                {steps.map((s, i) => (
                                    <div key={i} className="flex-1">
                                        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: i <= step ? '100%' : '0%' }}
                                                transition={{ duration: 0.5, ease: 'easeOut' }}
                                                className={`h-full rounded-full ${i < step ? 'bg-[#ff6b00]' : i === step ? 'bg-gradient-to-r from-[#ff6b00] to-[#ff8533] progress-pulse' : ''}`}
                                            />
                                        </div>
                                        <p className={`text-[10px] mt-2 font-medium transition-colors ${i <= step ? 'text-[#ff6b00]' : 'text-white/30'}`}>
                                            Step {i + 1}: {s.title}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Step Content */}
                            <div className="relative min-h-[280px] overflow-hidden">
                                <AnimatePresence mode="wait" custom={dir}>
                                    <motion.div
                                        key={step}
                                        custom={dir}
                                        variants={slideVariants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                        className="w-full"
                                    >
                                        <h3 className="text-xl font-bold text-white mb-1">{steps[step].title}</h3>
                                        <p className="text-white/40 text-sm mb-6">{steps[step].subtitle}</p>

                                        {step === 0 && (
                                            <div className="grid grid-cols-2 gap-3">
                                                {projectTypes.map((pt) => {
                                                    const Icon = pt.icon;
                                                    const selected = project === pt.id;
                                                    return (
                                                        <motion.button
                                                            key={pt.id}
                                                            onClick={() => setProject(pt.id)}
                                                            whileHover={{ scale: 1.03 }}
                                                            whileTap={{ scale: 0.98 }}
                                                            className={`flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all duration-300 ${selected
                                                                    ? 'bg-[#ff6b00]/15 border-[#ff6b00]/60 shadow-[0_0_20px_rgba(255,107,0,0.15)]'
                                                                    : 'bg-white/3 border-white/10 hover:bg-white/5 hover:border-white/20'
                                                                }`}
                                                        >
                                                            <Icon size={28} className={selected ? 'text-[#ff6b00]' : 'text-white/40'} />
                                                            <span className={`text-sm font-semibold ${selected ? 'text-white' : 'text-white/60'}`}>
                                                                {pt.label}
                                                            </span>
                                                        </motion.button>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {step === 1 && (
                                            <div className="grid grid-cols-2 gap-3">
                                                {materialTypes.map((mt) => {
                                                    const Icon = mt.icon;
                                                    const selected = material === mt.id;
                                                    return (
                                                        <motion.button
                                                            key={mt.id}
                                                            onClick={() => setMaterial(mt.id)}
                                                            whileHover={{ scale: 1.03 }}
                                                            whileTap={{ scale: 0.98 }}
                                                            className={`flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all duration-300 ${selected
                                                                    ? 'bg-[#ff6b00]/15 border-[#ff6b00]/60 shadow-[0_0_20px_rgba(255,107,0,0.15)]'
                                                                    : 'bg-white/3 border-white/10 hover:bg-white/5 hover:border-white/20'
                                                                }`}
                                                        >
                                                            <Icon size={28} className={selected ? 'text-[#ff6b00]' : 'text-white/40'} />
                                                            <span className={`text-sm font-semibold ${selected ? 'text-white' : 'text-white/60'}`}>
                                                                {mt.label}
                                                            </span>
                                                        </motion.button>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {step === 2 && (
                                            <div className="space-y-4">
                                                {[
                                                    { key: 'name', label: 'Full Name', icon: User, type: 'text', placeholder: 'John Smith' },
                                                    { key: 'phone', label: 'Phone', icon: Phone, type: 'tel', placeholder: '(555) 123-4567' },
                                                    { key: 'email', label: 'Email', icon: Mail, type: 'email', placeholder: 'john@example.com' },
                                                    { key: 'zip', label: 'Zip Code', icon: MapPin, type: 'text', placeholder: '12345' },
                                                ].map((field) => {
                                                    const Icon = field.icon;
                                                    return (
                                                        <div key={field.key} className="relative">
                                                            <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                                                            <input
                                                                type={field.type}
                                                                placeholder={field.placeholder}
                                                                value={contact[field.key]}
                                                                onChange={(e) => setContact({ ...contact, [field.key]: e.target.value })}
                                                                className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#ff6b00]/50 focus:bg-white/8 transition-all duration-300"
                                                            />
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                                <button
                                    onClick={goBack}
                                    disabled={step === 0}
                                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${step === 0 ? 'text-white/20 cursor-not-allowed' : 'glass text-white/70 hover:text-white'
                                        }`}
                                >
                                    <ArrowLeft size={16} />
                                    Back
                                </button>

                                {step < 2 ? (
                                    <motion.button
                                        onClick={goNext}
                                        disabled={!canProceed()}
                                        whileHover={canProceed() ? { scale: 1.03 } : {}}
                                        whileTap={canProceed() ? { scale: 0.98 } : {}}
                                        className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${canProceed()
                                                ? 'bg-gradient-to-r from-[#ff6b00] to-[#e05e00] text-white hover:shadow-[0_0_25px_rgba(255,107,0,0.4)]'
                                                : 'bg-white/5 text-white/30 cursor-not-allowed'
                                            }`}
                                    >
                                        Continue
                                        <ArrowRight size={16} />
                                    </motion.button>
                                ) : (
                                    <motion.button
                                        onClick={handleSubmit}
                                        disabled={!canProceed()}
                                        whileHover={canProceed() ? { scale: 1.03 } : {}}
                                        whileTap={canProceed() ? { scale: 0.98 } : {}}
                                        className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${canProceed()
                                                ? 'bg-gradient-to-r from-[#ff6b00] to-[#e05e00] text-white hover:shadow-[0_0_25px_rgba(255,107,0,0.4)]'
                                                : 'bg-white/5 text-white/30 cursor-not-allowed'
                                            }`}
                                    >
                                        Get Quote
                                        <Send size={16} />
                                    </motion.button>
                                )}
                            </div>
                        </>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
