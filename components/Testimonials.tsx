import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  text: string;
  rating: number;
}

const testimonialData: Testimonial[] = [
  {
    id: 1,
    name: "Dr. Rajesh Sharma",
    role: "Parent of Class X Student",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&h=200&auto=format&fit=crop",
    text: "S.G.N International has truly transformed my son's approach to learning. The practical labs and the emphasis on holistic development have made him more confident and curious.",
    rating: 5
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Alumni (Batch 2018)",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&h=200&auto=format&fit=crop",
    text: "The support I received from the teachers here laid the foundation for my career in Engineering. The balance between academics and sports is what sets this school apart.",
    rating: 5
  },
  {
    id: 3,
    name: "Arjun Singh",
    role: "School Sports Captain",
    image: "https://images.unsplash.com/photo-1543965170-4c01e586684e?q=80&w=200&h=200&auto=format&fit=crop",
    text: "Having a massive ground to practice Cricket every day while maintaining my grades seemed impossible until I joined S.G.N. The infrastructure here is world-class.",
    rating: 4
  },
  {
    id: 4,
    name: "Mrs. Linda D'Souza",
    role: "Senior Coordinator",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=200&h=200&auto=format&fit=crop",
    text: "I have been with S.G.N since 2008. Seeing the school grow from a small building to this massive campus with 3000 students has been a journey of dedication and excellence.",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialData.length);
      setIsAnimating(false);
    }, 300);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + testimonialData.length) % testimonialData.length);
      setIsAnimating(false);
    }, 300);
  };

  const current = testimonialData[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 text-gray-100 transform -rotate-12 z-0">
        <Quote size={200} fill="currentColor" />
      </div>
      <div className="absolute bottom-20 right-20 text-gray-100 transform rotate-12 z-0">
        <Quote size={200} fill="currentColor" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sgn-primary font-bold uppercase tracking-widest text-sm mb-3">Community Voices</h2>
          <h3 className="text-4xl font-serif font-bold text-gray-900">What People Say</h3>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 relative">
            <div 
              className={`transition-opacity duration-300 transform ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
            >
              <div className="flex flex-col items-center text-center">
                {/* Image */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img 
                      src={current.image} 
                      alt={current.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-sgn-secondary text-sgn-primary p-2 rounded-full shadow-md">
                    <Quote size={16} fill="currentColor" />
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={20} 
                      fill={i < current.rating ? "currentColor" : "none"} 
                      className={i < current.rating ? "" : "text-gray-300"}
                    />
                  ))}
                </div>

                {/* Text */}
                <blockquote className="text-xl md:text-2xl text-gray-700 font-serif leading-relaxed mb-8 italic">
                  "{current.text}"
                </blockquote>

                {/* Author */}
                <div>
                  <h4 className="font-bold text-lg text-sgn-primary">{current.name}</h4>
                  <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">{current.role}</p>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button 
              onClick={handlePrev}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-white shadow-lg text-gray-400 hover:text-sgn-primary hover:scale-110 transition-all hidden md:block"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-white shadow-lg text-gray-400 hover:text-sgn-primary hover:scale-110 transition-all hidden md:block"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonialData.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAnimating(true);
                  setTimeout(() => {
                    setCurrentIndex(index);
                    setIsAnimating(false);
                  }, 300);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-sgn-primary w-8' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
