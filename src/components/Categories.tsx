import React from "react";
import { motion } from "motion/react";
import { MessageSquare, ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "../data";
import LucideIcon from "./LucideIcon";

export default function Categories() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const getWhatsAppLink = (categoryTitle: string) => {
    const encodedText = encodeURIComponent(
      `Olá! Estava navegando no site da Selo Brasil Importação e gostaria de saber mais sobre a categoria de *${categoryTitle}*. Poderia me enviar o catálogo de produtos e os valores?`
    );
    return `https://wa.me/5543999999999?text=${encodedText}`;
  };

  return (
    <section id="categorias" className="py-24 bg-[#151515] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#F36B21]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F36B21]/10 border border-[#F36B21]/20 text-[#F36B21] text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] animate-ping" />
            Catálogo Premium
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase">
            NOSSAS CATEGORIAS
          </h2>
          
          <p className="mt-4 text-gray-400 font-sans text-base sm:text-lg">
            Navegue por nossa grade de produtos cuidadosamente selecionados para garantir variedade, beleza e utilidade em seu cotidiano.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {CATEGORIES.map((cat, index) => {
            // Immersive UI variation patterns:
            // 0 -> Glass translucent panel with top orange hover blur
            // 1 -> High contrast solid orange background with dark details
            // 2 -> Deep charcoal gradient panel with subtle borders
            // 3 -> Structured #333333 container with refined white/10 borders
            const variantType = index % 4;

            let cardClasses = "";
            let textTitleClasses = "";
            let textDescClasses = "";
            let iconBoxClasses = "";
            let badgeClasses = "";
            let btnClasses = "";

            if (variantType === 0) {
              cardClasses = "bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10";
              textTitleClasses = "text-white group-hover:text-[#F36B21]";
              textDescClasses = "text-gray-400";
              iconBoxClasses = "bg-black/60 text-[#F36B21] border border-white/10 group-hover:bg-[#F36B21] group-hover:text-black";
              badgeClasses = "text-gray-500 bg-black/40 border border-white/5";
              btnClasses = "text-[#F36B21] hover:text-white";
            } else if (variantType === 1) {
              cardClasses = "bg-[#F36B21] border border-transparent shadow-lg shadow-[#F36B21]/10 hover:shadow-[#F36B21]/20";
              textTitleClasses = "text-black";
              textDescClasses = "text-black/70";
              iconBoxClasses = "bg-black/90 text-[#F36B21] border border-transparent group-hover:bg-black group-hover:text-white";
              badgeClasses = "text-black/80 bg-black/10 border border-black/10";
              btnClasses = "text-black hover:text-black/85";
            } else if (variantType === 2) {
              cardClasses = "bg-gradient-to-br from-[#1c1c1c] to-[#0f0f0f] border border-white/5 hover:border-white/10";
              textTitleClasses = "text-white group-hover:text-[#F36B21]";
              textDescClasses = "text-gray-400";
              iconBoxClasses = "bg-white/5 text-[#F36B21] border border-white/5 group-hover:bg-[#F36B21] group-hover:text-black";
              badgeClasses = "text-gray-500 bg-black/40 border border-white/5";
              btnClasses = "text-[#F36B21] hover:text-white";
            } else {
              cardClasses = "bg-[#333333] border border-white/10 hover:bg-[#3d3d3d]";
              textTitleClasses = "text-white group-hover:text-[#F36B21]";
              textDescClasses = "text-gray-300";
              iconBoxClasses = "bg-black/40 text-[#F36B21] border border-white/5 group-hover:bg-[#F36B21] group-hover:text-black";
              badgeClasses = "text-gray-400 bg-black/40 border border-white/5";
              btnClasses = "text-[#F36B21] hover:text-white";
            }

            return (
              <motion.div
                key={cat.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between h-[360px] ${cardClasses}`}
              >
                {/* Category Background Image with gradient overlay (Except for the full orange variant to maintain typography readability) */}
                {variantType !== 1 && (
                  <div className="absolute inset-0 z-0">
                    <img
                      src={cat.imageUrl}
                      alt={cat.title}
                      className="w-full h-full object-cover opacity-20 group-hover:opacity-35 group-hover:scale-110 transition-all duration-700 ease-out select-none"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/90 to-transparent" />
                  </div>
                )}

                {/* Top Details (Icon and Indicator) */}
                <div className="relative z-10 flex justify-between items-start">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 ${iconBoxClasses}`}>
                    <LucideIcon name={cat.iconName} size={22} />
                  </div>
                  
                  <span className={`text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-1 rounded-md ${badgeClasses}`}>
                    Importado
                  </span>
                </div>

                {/* Bottom Info (Title, Description, CTA) */}
                <div className="relative z-10 pt-0 mt-auto">
                  <h3 className={`font-display font-extrabold text-2xl tracking-tight leading-snug transition-colors duration-200 ${textTitleClasses}`}>
                    {cat.title}
                  </h3>
                  
                  <p className={`font-sans text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed opacity-90 transition-opacity duration-200 ${textDescClasses}`}>
                    {cat.description}
                  </p>

                  {/* WhatsApp Link button */}
                  <div className={`mt-4 pt-4 border-t ${variantType === 1 ? "border-black/15" : "border-white/5"} flex items-center justify-between`}>
                    <a
                      href={getWhatsAppLink(cat.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-xs sm:text-sm font-display font-black transition-colors duration-200 group/btn ${btnClasses}`}
                    >
                      <MessageSquare size={14} className="group-hover/btn:scale-110 transition-transform" />
                      Consultar Catálogo
                      <ArrowUpRight size={14} className="opacity-0 group-hover/btn:opacity-100 -translate-x-1 group-hover/btn:translate-x-0 transition-all duration-200" />
                    </a>
                  </div>
                </div>

                {/* Ambient glow accent from top corner for glass variant */}
                {variantType === 0 && (
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#F36B21]/10 rounded-full blur-xl group-hover:bg-[#F36B21]/30 transition-all duration-500" />
                )}

                {/* Orange bottom glow border on hover */}
                {variantType !== 1 && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#F36B21]/0 to-transparent group-hover:via-[#F36B21] transition-all duration-500" />
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
