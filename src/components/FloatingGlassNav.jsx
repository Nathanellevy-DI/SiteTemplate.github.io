import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Check } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Showcase', href: '#visualizer' },
  { label: 'Process', href: '#how-it-works' },
  { label: 'Contact', href: '#estimate' },
];

export default function FloatingGlassNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-2 bg-[#1a1a1a]/80 backdrop-blur-2xl border-b border-white/5 shadow-2xl'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <motion.div
            className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-[#ff6b00] to-[#e05e00] font-black text-white transition-all duration-500 ${
              scrolled ? 'w-9 h-9 text-sm' : 'w-11 h-11 text-base'
            }`}
            whileHover={{ scale: 1.1, rotate: -5 }}
          >
            PB
          </motion.div>
          <div className="hidden sm:block">
            <span className={`font-bold text-white transition-all duration-500 ${scrolled ? 'text-base' : 'text-lg'}`}>
              Premium
            </span>
            <span className={`block text-[#ff6b00] font-medium leading-none transition-all duration-500 ${scrolled ? 'text-[10px]' : 'text-xs'}`}>
              BRAND TEMPLATE
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors duration-300 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#ff6b00] group-hover:w-2/3 transition-all duration-300 rounded-full" />
            </a>
          ))}
        </nav>

        {/* CTA + Phone */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="flex items-center gap-2 text-sm text-white/60 hover:text-[#ff6b00] transition-colors duration-300"
          >
            <Phone size={14} />
            <span className="font-medium">(555) 123-4567</span>
          </a>
          <a
            href="#estimate"
            className="relative overflow-hidden px-5 py-2.5 bg-gradient-to-r from-[#ff6b00] to-[#e05e00] text-white text-sm font-semibold rounded-full hover:shadow-[0_0_30px_rgba(255,107,0,0.4)] transition-all duration-300 group"
          >
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#e05e00] to-[#ff6b00] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-[#1a1a1a]/95 backdrop-blur-2xl border-t border-white/5"
          >
            <div className="px-4 py-6 space-y-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="block px-4 py-3 text-base font-medium text-white/80 hover:text-[#ff6b00] hover:bg-white/5 rounded-lg transition-all duration-300"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-4 space-y-3 border-t border-white/10">
                <a
                  href="#"
                  className="flex items-center gap-2 px-4 py-2 text-white/60 hover:text-[#ff6b00] transition-colors"
                >
                  <Phone size={16} />
                  <span className="font-medium">(555) 123-4567</span>
                </a>
                <a
                  href="#estimate"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center px-5 py-3 bg-gradient-to-r from-[#ff6b00] to-[#e05e00] text-white font-semibold rounded-full"
                >
                  Get Started
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
