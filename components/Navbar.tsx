import React, { useState, useEffect } from 'react';
import { useCursor } from './CustomCursor';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { setCursorType } = useCursor();
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'WORK', path: '/' },
    { name: 'ABOUT', path: '#about' }, // Simple anchor simulation
    { name: 'CONTACT', path: '#contact' },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-40 px-6 py-6 mix-blend-difference text-white transition-transform duration-300 ${isHidden ? '-translate-y-full' : 'translate-y-0'}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          {/* Logo */}
          <Link 
            to="/" 
            className="block hover:opacity-80 transition-opacity"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            aria-label="Home"
          >
            <svg 
              width="71" 
              height="77" 
              viewBox="0 0 71 77" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 md:h-12 w-auto text-primary"
            >
              <path d="M42.9181 39.5449C43.8897 39.5451 44.6777 40.3331 44.6779 41.3047C44.6779 42.2764 43.8898 43.0643 42.9181 43.0645C41.9463 43.0645 41.1583 42.2765 41.1583 41.3047C41.1585 40.333 41.9464 39.5449 42.9181 39.5449Z" fill="currentColor"/>
              <path fillRule="evenodd" clipRule="evenodd" d="M62.1084 0C73.7977 11.1302 70.3574 30.8126 69.2656 35.2402C68.1738 39.6683 64.5338 53.7994 43.7305 57.9844C27.0873 61.3324 19.8126 71.5507 18.2559 76.2412C17.0427 75.5738 14.4839 73.3533 13.9502 69.8115C13.4167 66.2695 15.4659 62.7152 16.5576 61.3809C16.5172 59.5611 16.5828 55.3036 17.165 52.8291C17.7474 50.3545 21.289 46.1373 22.9873 44.3379V43.0645L0 41.4268L23.5938 37.1201C23.5938 34.1117 26.101 29.356 27.3545 27.3545L15.8906 8.37012L30.9326 23.4727C34.1832 20.8043 37.2197 19.8546 38.332 19.7129C38.1865 18.3543 36.2904 16.7605 35.3604 16.1338C43.7061 17.3468 52.2218 27.0311 55.4365 31.7217C57.5228 19.883 53.5567 13.5671 51.3125 11.8887C61.1136 15.8678 60.7336 34.3305 59.3184 43.0645C63.6766 39.9168 64.6516 34.9564 66.7656 24.2051L66.7783 24.1406C68.4766 15.5036 64.3728 4.44788 62.1084 0ZM24.4434 46.6426C18.7665 50.5727 19.2471 56.6496 20.1973 59.1973C21.9928 57.1109 27.2937 55.2147 29.7197 54.5273C26.4203 52.1013 24.8276 48.2601 24.4434 46.6426ZM44.6779 27.759C38.8849 27.1705 35.1857 29.6241 32.1531 34.2943C29.1205 38.9646 30.2288 51.1409 38.761 52.5932C47.1038 53.5192 50.8877 47.7949 50.8877 42.8628C50.7062 36.8164 43.4701 34.5742 40.6377 36.3311C36.1721 39.101 37.0514 45.2909 40.6377 47.7949C37.0039 48.5215 33.4238 41.9915 36.8731 36.3311C39.0296 33.1241 45.4898 30.8584 52.707 36.8164C51.777 34.2486 50.0446 28.3041 44.6779 27.759Z" fill="currentColor" />
            </svg>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className="font-mono text-sm tracking-widest hover:text-primary transition-colors relative group"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                <span className="text-primary mr-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{'//'}</span>
                {link.name}
              </a>
            ))}
            <a 
              href="#"
              className="font-mono text-sm tracking-widest border border-white/20 px-4 py-1 hover:bg-white hover:text-black transition-colors"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              RESUME
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background z-30 flex items-center justify-center"
          >
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-sans text-4xl font-bold hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};