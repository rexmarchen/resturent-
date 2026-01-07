
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, UtensilsCrossed, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Reviews', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHome = location.pathname === '/';

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' 
          : 'bg-transparent py-8'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3 group">
          <motion.div 
            whileHover={{ rotate: 180 }}
            className={`p-2 rounded-full transition-colors ${scrolled ? 'bg-red-800 text-white' : 'bg-white text-red-800'}`}
          >
            <UtensilsCrossed className="w-5 h-5" />
          </motion.div>
          <span className={`text-2xl font-bold font-serif tracking-tight transition-colors ${
            !scrolled && isHome ? 'text-white' : 'text-stone-900'
          }`}>
            Lisbon Tapas
          </span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`relative text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-red-700 ${
                !scrolled && isHome ? 'text-white/80' : 'text-stone-500'
              }`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div layoutId="navMarker" className="absolute -bottom-2 left-0 right-0 h-0.5 bg-red-800" />
              )}
            </Link>
          ))}
          <Link to="/booking" className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
            !scrolled && isHome 
              ? 'bg-white text-red-800 hover:bg-stone-100' 
              : 'bg-red-800 text-white hover:bg-red-900 hover:shadow-lg'
          }`}>
            Reserve
          </Link>
        </div>

        <div className="md:hidden flex items-center space-x-4">
           <a href="tel:+441978123456" className={`p-2 rounded-full ${!scrolled && isHome ? 'text-white' : 'text-stone-900'}`}>
             <Phone className="w-5 h-5" />
           </a>
           <button onClick={() => setIsOpen(!isOpen)} className={`${!scrolled && isHome ? 'text-white' : 'text-stone-900'}`}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-0 bg-stone-900 text-white z-[60] flex flex-col items-center justify-center space-y-8"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 p-4">
              <X className="w-8 h-8" />
            </button>
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setIsOpen(false)}
                className="text-4xl font-serif font-bold hover:text-gold transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/booking" 
              onClick={() => setIsOpen(false)} 
              className="mt-8 bg-red-800 text-white px-12 py-5 rounded-full font-bold text-xl"
            >
              Book a Table
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
