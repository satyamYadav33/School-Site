import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<'default' | 'about' | 'facilities' | 'testimonials' | 'contact'>('default');
  const [isVisible, setIsVisible] = useState(false);

  // Track mouse movement
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    document.body.addEventListener('mouseenter', onMouseEnter);
    document.body.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.body.removeEventListener('mouseenter', onMouseEnter);
      document.body.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isVisible]);

  // Track hover states for clickables
  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    return () => document.removeEventListener('mouseover', handleMouseOver);
  }, []);

  // Track active section to change cursor style
  useEffect(() => {
    const observerOptions = {
      threshold: 0.5,
      rootMargin: "-10% 0px -10% 0px" 
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (id === 'home') setCursorVariant('default');
          else if (id === 'about') setCursorVariant('about');
          else if (id === 'facilities') setCursorVariant('facilities');
          else if (id === 'testimonials') setCursorVariant('testimonials');
          else if (id === 'contact') setCursorVariant('contact');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = document.querySelectorAll('section, footer');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Styles based on variant
  const getCursorStyles = () => {
    const base = "fixed pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out flex items-center justify-center";
    
    // Size changes based on hover
    const size = isHovering ? "w-16 h-16" : "w-8 h-8";
    
    switch (cursorVariant) {
      case 'about':
        // Blue Ring for About
        return `${base} ${size} border-2 border-sgn-primary rounded-full bg-sgn-primary/10 backdrop-blur-sm`;
      case 'facilities':
        // Green Square for Facilities (Grounds)
        return `${base} ${size} bg-sgn-accent/30 border-2 border-sgn-accent rounded-lg backdrop-blur-sm`;
      case 'testimonials':
        // Indigo Hexagon/Rounded-Square for Testimonials
        return `${base} ${size} bg-indigo-500/20 border-2 border-indigo-600 rounded-xl backdrop-blur-sm rotate-12`;
      case 'contact':
        // Gold Diamond/Rotate for Contact
        return `${base} ${size} bg-sgn-secondary/30 border-2 border-sgn-secondary rotate-45 rounded-sm backdrop-blur-sm`;
      case 'default':
      default:
        // White Ring for Home (Dark background)
        return `${base} ${size} border-2 border-white rounded-full bg-white/20 backdrop-blur-sm`;
    }
  };

  const getDotStyles = () => {
    const base = "fixed pointer-events-none z-[100] w-2 h-2 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-colors duration-300";
    switch (cursorVariant) {
        case 'about': return `${base} bg-sgn-primary`;
        case 'facilities': return `${base} bg-sgn-accent`;
        case 'testimonials': return `${base} bg-indigo-600`;
        case 'contact': return `${base} bg-sgn-secondary`;
        default: return `${base} bg-white`;
    }
  };

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null; // Don't render on touch devices
  }

  return (
    <>
      {/* Main Cursor Shape */}
      <div 
        className={getCursorStyles()}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
      {/* Center Dot */}
      <div 
        className={getDotStyles()}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
    </>
  );
};

export default CustomCursor;
