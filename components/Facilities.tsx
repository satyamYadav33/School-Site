import React from 'react';
import { Palette, Dumbbell, Baby, Music } from 'lucide-react';

const Facilities: React.FC = () => {
  return (
    <section id="facilities" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sgn-primary font-bold uppercase tracking-widest text-sm mb-3">Our Campus</h2>
          <h3 className="text-4xl font-serif font-bold text-gray-900">World-Class Infrastructure</h3>
          <p className="mt-4 text-gray-600 text-lg">
            Designed to support the varied interests of our students, from sports to performing arts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Ground */}
          <div className="group relative overflow-hidden rounded-2xl shadow-lg h-96 cursor-pointer">
            <img 
              src="https://picsum.photos/400/600?random=2" 
              alt="Main Sports Ground" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
              <div className="bg-sgn-secondary w-12 h-12 rounded-full flex items-center justify-center mb-4 text-sgn-primary">
                <Dumbbell size={24} />
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">Main Sports Arena</h4>
              <p className="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                A vast expanse dedicated to major sports events, cricket, football, and athletic training.
              </p>
            </div>
          </div>

          {/* Kids Play Area */}
          <div className="group relative overflow-hidden rounded-2xl shadow-lg h-96 cursor-pointer mt-0 md:-mt-8">
            <img 
              src="https://picsum.photos/400/600?random=3" 
              alt="Kids Play Area" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sgn-primary/90 via-sgn-primary/30 to-transparent p-8 flex flex-col justify-end">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-sgn-primary">
                <Baby size={24} />
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">Kindergarten Lawn</h4>
              <p className="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                A safe, lush green grass ground equipped with modern swings and play sets for our youngest learners.
              </p>
            </div>
          </div>

          {/* Performance Ground */}
          <div className="group relative overflow-hidden rounded-2xl shadow-lg h-96 cursor-pointer">
            <img 
              src="https://picsum.photos/400/600?random=4" 
              alt="Prayer and Performance Ground" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
              <div className="bg-sgn-secondary w-12 h-12 rounded-full flex items-center justify-center mb-4 text-sgn-primary">
                <Music size={24} />
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">Cultural Plaza</h4>
              <p className="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Dedicated space for morning prayers, assemblies, and open-air theatrical performances.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Facilities;
