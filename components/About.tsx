import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-sgn-secondary/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-sgn-primary/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <img 
              src="https://picsum.photos/600/500?random=1" 
              alt="Students Learning" 
              className="relative rounded-2xl shadow-2xl z-10 w-full object-cover h-[500px]"
            />
            <div className="absolute bottom-10 -right-6 md:-right-12 z-20 bg-white p-6 rounded-xl shadow-xl max-w-xs border-l-4 border-sgn-secondary">
              <p className="text-sgn-primary font-serif italic text-lg">
                "Education is not the learning of facts, but the training of the mind to think."
              </p>
              <p className="mt-2 text-gray-500 text-sm font-bold">- Principal's Message</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-sgn-primary font-bold uppercase tracking-widest text-sm">Our Legacy</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
              Nurturing Minds <br /> Since 2006
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              At S.G.N International School, we go beyond textbooks. With a rich history spanning nearly two decades, we have established ourselves as a beacon of quality education affiliated with the CBSE Board.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our diverse campus of 3000 students and 100 dedicated mentors thrives on a practical approach to learning. We don't just teach; we demonstrate, experiment, and experience.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <div className="border-l-2 border-sgn-secondary pl-4">
                <h4 className="font-bold text-xl text-gray-900">Practical Curriculum</h4>
                <p className="text-gray-500 mt-2">Hands-on learning modules integrated into every subject.</p>
              </div>
              <div className="border-l-2 border-sgn-secondary pl-4">
                <h4 className="font-bold text-xl text-gray-900">Holistic Growth</h4>
                <p className="text-gray-500 mt-2">Balancing academic excellence with moral and physical development.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
