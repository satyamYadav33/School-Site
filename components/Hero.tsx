import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, BookOpen, Trophy, Music } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop", // Classroom/Library
    title: "Academic Excellence",
    subtitle: "Practical Learning & Modern Labs",
    icon: <BookOpen className="w-6 h-6" />,
    description: "S.G.N International School provides a holistic, practical learning environment for 3000+ students."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?q=80&w=2071&auto=format&fit=crop", // Football/Sports
    title: "Sports & Vitality",
    subtitle: "Expansive Grounds & Training",
    icon: <Trophy className="w-6 h-6" />,
    description: "Our massive sports complex nurtures physical growth, teamwork, and competitive spirit."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=2070&auto=format&fit=crop", // Stage/Performance
    title: "Creative Arts",
    subtitle: "Cultural Plaza & Auditorium",
    icon: <Music className="w-6 h-6" />,
    description: "A dedicated cultural hub where students express themselves through music, dance, and theater."
  }
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Background Slideshow */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sgn-primary/90 to-transparent mix-blend-multiply" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8 animate-fade-in-up">
            <div className="flex items-center gap-3 mb-4">
               <span className="p-2 bg-sgn-secondary rounded-full text-sgn-primary">
                 {slides[currentSlide].icon}
               </span>
               <span className="text-sgn-secondary font-semibold tracking-wider text-sm uppercase">
                 {slides[currentSlide].subtitle}
               </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight drop-shadow-lg transition-all duration-500">
              {slides[currentSlide].title}
            </h1>
            
            <p className="mt-4 text-xl text-gray-200 font-light max-w-lg transition-all duration-500">
              {slides[currentSlide].description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button 
                  onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})}
                  className="px-8 py-4 bg-sgn-secondary text-sgn-primary font-bold rounded-full hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                Discover More <ArrowRight size={20} />
              </button>
              <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-sgn-primary transition-all flex items-center justify-center"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Slider Indicators / Preview (Optional visual balance) */}
          <div className="hidden md:flex flex-col gap-4 items-end">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(index)}
                className={`group flex items-center gap-4 transition-all duration-300 ${
                  index === currentSlide ? 'opacity-100 translate-x-0' : 'opacity-50 translate-x-4 hover:opacity-80'
                }`}
              >
                <div className={`text-right transition-colors ${index === currentSlide ? 'text-white' : 'text-gray-400'}`}>
                  <p className="font-bold text-lg">{slide.title}</p>
                </div>
                <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center overflow-hidden transition-all ${
                  index === currentSlide ? 'border-sgn-secondary scale-110' : 'border-white/30'
                }`}>
                   <img src={slide.image} className="w-full h-full object-cover" alt="thumbnail" />
                </div>
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="text-white/70" size={32} />
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate3d(0, 40px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;
