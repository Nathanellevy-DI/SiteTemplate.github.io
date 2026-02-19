import { motion } from 'framer-motion';
import { Phone, Mail, Clock, MapPin, ArrowUpRight, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const serviceLinks = [
    { label: 'Service One', href: '#services' },
    { label: 'Service Two', href: '#services' },
    { label: 'Service Three', href: '#services' },
    { label: 'Service Four', href: '#services' },
];

const locationLinks = [
    'City One', 'City Two', 'Region One',
    'Area A', 'Area B', 'Area C',
];

const socials = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Twitter, href: '#', label: 'Twitter' },
];

export default function Footer() {
    return (
        <footer className="relative bg-[#111111] border-t border-white/5">
            {/* Top CTA Bar */}
            <div className="bg-gradient-to-r from-[#ff6b00] to-[#e05e00]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <h3 className="text-xl font-bold text-white">Ready to Get Started?</h3>
                        <p className="text-white/80 text-sm">Contact us today for a free consultation.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <a
                            href="#"
                            className="flex items-center gap-2 px-5 py-3 bg-white text-[#1a1a1a] font-bold rounded-full hover:bg-white/90 transition-colors text-sm"
                        >
                            <Phone size={16} />
                            (555) 123-4567
                        </a>
                        <a
                            href="#estimate"
                            className="flex items-center gap-2 px-5 py-3 bg-white/20 text-white font-semibold rounded-full hover:bg-white/30 transition-colors text-sm backdrop-blur-sm"
                        >
                            Get Started
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff6b00] to-[#e05e00] flex items-center justify-center font-black text-white text-sm">
                                PB
                            </div>
                            <div>
                                <span className="font-bold text-white text-lg">Premium</span>
                                <span className="block text-[#ff6b00] text-[10px] font-semibold tracking-wider">BRAND TEMPLATE</span>
                            </div>
                        </div>
                        <p className="text-white/40 text-sm leading-relaxed mb-6">
                            Your premier partner for excellence. delivering top-tier solutions for residential and commercial projects.
                        </p>
                        <div className="flex items-center gap-2">
                            {socials.map((s) => {
                                const Icon = s.icon;
                                return (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        aria-label={s.label}
                                        className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/40 hover:text-[#ff6b00] hover:bg-white/10 transition-all duration-300"
                                    >
                                        <Icon size={18} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-5 uppercase tracking-wider">Services</h4>
                        <ul className="space-y-3">
                            {serviceLinks.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} className="text-white/40 hover:text-[#ff6b00] text-sm transition-colors duration-300 flex items-center gap-1 group">
                                        {link.label}
                                        <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Locations */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-5 uppercase tracking-wider">Service Areas</h4>
                        <ul className="space-y-3">
                            {locationLinks.map((loc) => (
                                <li key={loc}>
                                    <span className="text-white/40 text-sm flex items-center gap-2">
                                        <MapPin size={12} className="text-[#ff6b00]/50" />
                                        {loc}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-5 uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Phone size={16} className="text-[#ff6b00] mt-0.5" />
                                <div>
                                    <a href="#" className="text-white/70 hover:text-white text-sm font-medium transition-colors">
                                        (555) 123-4567
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail size={16} className="text-[#ff6b00] mt-0.5" />
                                <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">
                                    contact@example.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock size={16} className="text-[#ff6b00] mt-0.5" />
                                <div className="text-white/40 text-sm leading-relaxed">
                                    <p>Mon – Fri: 9AM – 5PM</p>
                                    <p>Sat: 10AM – 2PM</p>
                                    <p>Sun: Closed</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-white/30 text-xs">
                        © {new Date().getFullYear()} Premium Brand. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-xs text-white/30">
                        <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white/60 transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
