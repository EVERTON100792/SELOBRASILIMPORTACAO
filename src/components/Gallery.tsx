import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { GALLERY_ITEMS } from "../data";

export default function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Handle keyboard navigation for lightbox
  useEffect(() => {
    if (selectedIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIdx(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIdx((prev) => (prev !== null ? (prev + 1) % GALLERY_ITEMS.length : null));
      } else if (e.key === "ArrowLeft") {
        setSelectedIdx((prev) =>
          prev !== null ? (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIdx]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % GALLERY_ITEMS.length);
  };

  return (
    <section id="galeria" className="py-24 bg-[#151515] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#F36B21]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] animate-ping" />
            Galeria de Fotos
          </div>
          
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            NOSSO SHOWROOM & PRODUTOS
          </h2>
          
          <p className="mt-4 text-gray-400 font-sans text-base sm:text-lg">
            Dê uma olhada em nossa variedade e na organização do nosso espaço físico. Clique em qualquer imagem para ampliar.
          </p>
        </div>

        {/* Elegant Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onClick={() => setSelectedIdx(index)}
              className="group relative rounded-2xl overflow-hidden border border-white/5 bg-[#333333]/15 aspect-[4/3] cursor-pointer"
            >
              {/* Image */}
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500 ease-out select-none"
                referrerPolicy="no-referrer"
              />

              {/* Dark Overlay on Hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

              {/* Info inside image - slides up on hover */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 z-10 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#F36B21] font-extrabold">
                  {item.category}
                </span>
                <h3 className="font-sans font-extrabold text-lg text-white mt-1">
                  {item.title}
                </h3>
                <div className="mt-4 flex items-center gap-2 text-white/70 text-xs font-sans">
                  <Maximize2 size={12} className="text-[#F36B21]" />
                  Clique para ampliar
                </div>
              </div>

              {/* Small expand icon on top-right on hover */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                <Maximize2 size={16} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-10 select-none"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedIdx(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-[#F36B21] text-white flex items-center justify-center transition-all duration-200 cursor-pointer z-50 border border-white/10"
              aria-label="Close Lightbox"
            >
              <X size={24} />
            </button>

            {/* Left navigation arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-10 w-12 h-12 rounded-full bg-white/5 hover:bg-[#F36B21] hover:text-white text-gray-300 flex items-center justify-center transition-all duration-200 cursor-pointer z-50 border border-white/5"
              aria-label="Previous Image"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Image Container with Title details */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[80vh] flex flex-col items-center"
            >
              <img
                src={GALLERY_ITEMS[selectedIdx].imageUrl}
                alt={GALLERY_ITEMS[selectedIdx].title}
                className="max-w-full max-h-[70vh] rounded-2xl object-contain border border-white/10 shadow-2xl"
                referrerPolicy="no-referrer"
              />

              {/* Label & Description at the bottom of the image inside the Lightbox */}
              <div className="mt-4 text-center max-w-2xl px-4">
                <span className="text-xs font-mono font-extrabold text-[#F36B21] uppercase tracking-widest">
                  {GALLERY_ITEMS[selectedIdx].category}
                </span>
                <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-white mt-1">
                  {GALLERY_ITEMS[selectedIdx].title}
                </h3>
              </div>
            </motion.div>

            {/* Right navigation arrow */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-10 w-12 h-12 rounded-full bg-white/5 hover:bg-[#F36B21] hover:text-white text-gray-300 flex items-center justify-center transition-all duration-200 cursor-pointer z-50 border border-white/5"
              aria-label="Next Image"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
