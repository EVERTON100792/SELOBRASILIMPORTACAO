import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import type { Testimonial } from "../types";

interface AnimatedTestimonialsProps {
  testimonials: Testimonial[];
}

export default function AnimatedTestimonials({ testimonials }: AnimatedTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const handleNext = () => setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  const t = testimonials[activeIndex];
  if (!t) return null;

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="overflow-hidden rounded-2xl">
        <div
          key={activeIndex}
          className="relative bg-white/[0.03] border border-white/10 p-8 sm:p-10 rounded-2xl backdrop-blur-sm"
        >
          <Quote className="absolute top-6 left-6 w-12 h-12 text-[#F36B21]/10" />
          <div className="flex flex-col items-center text-center relative z-10">
            <img
              src={t.avatarUrl}
              alt={t.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#F36B21]/30 shadow-lg shadow-[#F36B21]/10 mb-4"
            />
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#F36B21] text-[#F36B21]" />
              ))}
            </div>
            <p className="text-sm text-gray-300 leading-relaxed italic mb-6 max-w-lg">
              "{t.text}"
            </p>
            <div>
              <h4 className="text-sm font-bold font-display text-white">{t.name}</h4>
              <span className="text-xs text-gray-500">{t.role}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={handlePrev}
          className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#F36B21] hover:text-white hover:border-[#F36B21] transition-all duration-300 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                index === activeIndex ? "w-6 bg-[#F36B21]" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
        <button
          onClick={handleNext}
          className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#F36B21] hover:text-white hover:border-[#F36B21] transition-all duration-300 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
