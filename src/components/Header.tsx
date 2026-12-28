import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  isTransparent?: boolean;
  compact?: boolean;
  contactHref?: string;
}

const Header = ({ isTransparent = false, compact = false, contactHref = '/#kontakt' }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Kancelarii', href: '/o-kancelarii/' },
    { name: 'Specjalizacje', href: '/#specjalizacje' },
    { name: 'Zasady współpracy', href: '/zasady-wspolpracy/' },
    { name: 'Blog', href: '/blog/' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-2 md:py-4 landscape:py-1 landscape:md:py-2 landscape:lg:py-4 ${
        compact ? 'bg-brand-dark border-b border-brand-gold/30' :
          isScrolled || !isTransparent ? 'bg-brand-dark shadow-xl' : 'bg-transparent'
      }`}
      style={{
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)'
      }}
    >
      <div className={`mx-auto flex items-center justify-between ${
        compact ? 'w-[88%] max-w-[1280px]' : 'container px-4 md:px-8'
      }`}>
        <a href="/" className="hover:opacity-90 transition-opacity shrink-0">
          <Logo compact={compact} />
        </a>

        {/* Desktop Navigation */}
        <nav className={`hidden items-center ${
          compact ? 'min-[900px]:flex gap-3 min-[1100px]:gap-5 xl:gap-8' : 'lg:flex space-x-8 landscape:space-x-3 landscape:lg:space-x-8'
        }`}>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="relative group text-white uppercase text-[10px] lg:text-xs tracking-widest landscape:tracking-wider landscape:lg:tracking-widest font-light py-2 whitespace-nowrap"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a 
            href={contactHref}
            className={`border border-brand-gold text-brand-gold py-2 landscape:py-1 landscape:lg:py-2 uppercase text-[10px] hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 text-center whitespace-nowrap ${
              compact
                ? 'px-3 tracking-wider min-[1100px]:px-6 min-[1100px]:tracking-[0.2em]'
                : 'px-6 landscape:px-3 landscape:lg:px-6 tracking-[0.2em] landscape:tracking-wider landscape:lg:tracking-[0.2em]'
            }`}
          >
            Umów spotkanie
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          aria-label={isMobileMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={isMobileMenuOpen}
          className={`${compact ? 'min-[900px]:hidden' : 'lg:hidden'} text-brand-gold p-2`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            // Animating height on exit restores the old scroll position and cancels anchor navigation.
            exit={{ opacity: 0 }}
            className={`${compact ? 'min-[900px]:hidden' : 'lg:hidden'} bg-brand-dark border-t border-brand-gold/20 overflow-hidden max-h-[80vh] overflow-y-auto`}
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white uppercase text-sm tracking-[0.2em] border-b border-brand-gold/10 pb-2"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={contactHref}
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-brand-gold text-brand-dark text-center py-3 uppercase text-xs tracking-[0.2em] font-bold"
              >
                Umów spotkanie
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
