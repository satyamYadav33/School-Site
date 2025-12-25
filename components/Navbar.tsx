import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Academics', id: 'academics' },
  { label: 'Facilities', id: 'facilities' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Contact', id: 'contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className={`p-2 rounded-full ${isScrolled ? 'bg-sgn-primary text-white' : 'bg-white text-sgn-primary'} mr-3`}>
                <GraduationCap size={28} />
            </div>
            <div className="flex flex-col">
                <span className={`font-serif font-bold text-xl ${isScrolled ? 'text-sgn-primary' : 'text-white'}`}>S.G.N International</span>
                <span className={`text-xs tracking-widest uppercase ${isScrolled ? 'text-sgn-secondary' : 'text-gray-200'}`}>Est. 2006</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`font-medium transition-colors duration-200 hover:text-sgn-secondary ${isScrolled ? 'text-gray-700' : 'text-white/90'}`}
              >
                {item.label}
              </button>
            ))}
            <button 
                onClick={() => scrollToSection('contact')}
                className="bg-sgn-secondary text-sgn-primary px-5 py-2 rounded-full font-bold hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-md"
            >
                Admissions
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md ${isScrolled ? 'text-gray-700' : 'text-white'} hover:text-sgn-secondary focus:outline-none`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl absolute w-full left-0 top-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block px-3 py-4 rounded-md text-base font-medium text-gray-700 hover:text-sgn-primary hover:bg-gray-50 w-full text-left border-b border-gray-100"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
