import React from "react";
import { motion } from "motion/react";
import { Star, ArrowRight, MessageCircle, Ship, Package, Globe } from "lucide-react";
import SeloLogo from "./SeloLogo";
import AuroraBackground from "./AuroraBackground";
import heroBgImg from "../assets/images/selo_hero_bg_1783030428881.jpg";

export default function Hero() {
  const handleScrollToCategories = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.querySelector("#categorias");
    if (target) {
      const offset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#151515] pt-24"
    >
      {/* Aurora animated background layer */}
      <AuroraBackground className="absolute inset-0 z-0" color="orange">
        <div className="w-full h-full" />
      </AuroraBackground>

      {/* Background image with darkened overlay */}
      <div className="absolute inset-0 z-[1]">
        <img
          src={heroBgImg}
          alt="Selo Brasil Importação Cargo Sunset"
          className="w-full h-full object-cover scale-105 select-none opacity-30 filter brightness-[0.3] contrast-[1.1]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#151515]/30 via-[#151515]/80 to-[#151515]" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
        <span className="absolute top-32 left-[8%] text-2xl animate-float opacity-20" style={{ animationDuration: "4s" }}>🚢</span>
        <span className="absolute top-56 right-[12%] text-xl animate-float opacity-20" style={{ animationDuration: "5s", animationDelay: "1s" }}>📦</span>
        <span className="absolute bottom-48 left-[15%] text-2xl animate-float opacity-20" style={{ animationDuration: "3.5s", animationDelay: "0.5s" }}>🌍</span>
        <span className="absolute top-1/3 left-[5%] text-xl animate-float opacity-15" style={{ animationDuration: "6s", animationDelay: "2s" }}>✈️</span>
        <span className="absolute bottom-1/4 right-[8%] text-xl animate-float opacity-15" style={{ animationDuration: "4.5s", animationDelay: "1.5s" }}>⚓</span>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Immersive UI Category Prefix Tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-6"
        >
          <span className="w-12 h-[1px] bg-[#F36B21]" />
          <span className="text-[#F36B21] font-display font-bold tracking-widest text-xs sm:text-sm uppercase italic">
            Excelência em Importados
          </span>
          <span className="w-12 h-[1px] bg-[#F36B21]" />
        </motion.div>

        {/* Central Logo with rotating ambient glow border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-6"
        >
          {/* Pulsing light ring around logo */}
          <div className="absolute inset-0 rounded-full bg-[#F36B21]/20 blur-xl animate-pulse" />
          <SeloLogo size={120} variant="colored" className="relative z-10" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight sm:leading-none max-w-4xl"
        >
          ATACADO E VAREJO DE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F36B21] via-[#FF8C32] to-[#F36B21] bg-[length:200%_auto] animate-gradient drop-shadow-[0_0_20px_rgba(243,107,33,0.3)]">
            PRODUTOS IMPORTADOS
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-6 font-sans text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed"
        >
          Produtos de qualidade, excelentes preços e atendimento especializado para toda a região de Rolândia e Paraná.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md sm:max-w-none"
        >
          {/* Orange Button: Ver Produtos */}
          <button
            onClick={handleScrollToCategories}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#F36B21] hover:bg-[#e25e1a] text-black px-8 py-4 rounded-xl font-display font-extrabold text-base transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-[#F36B21]/20 cursor-pointer group"
          >
            Ver Produtos
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform duration-200" />
          </button>

          {/* Black Button: Solicitar Atendimento pelo WhatsApp */}
          <a
            href="https://wa.me/5543999999999?text=Ol%C3%A1!%20Gostaria%20de%20atendimento%20da%20Selo%20Brasil%20Importa%C3%A7%C3%A3o."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-xl font-display font-extrabold text-base transition-all duration-300 transform hover:-translate-y-1"
          >
            <MessageCircle size={18} className="text-[#F36B21]" />
            Solicitar Atendimento
          </a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-12 w-full max-w-3xl"
        >
          {/* Indicator 1 */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-[#F36B21]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <span className="mt-2 font-sans font-extrabold text-white text-base">
              5,0 no Google
            </span>
            <span className="text-xs text-gray-400 mt-0.5 font-mono uppercase tracking-wider">
              Avaliação Máxima
            </span>
          </div>

          {/* Indicator 2 */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-[#F36B21]/10 flex items-center justify-center text-[#F36B21] border border-[#F36B21]/20 font-sans font-black text-xs">
              +500
            </div>
            <span className="mt-2 font-sans font-extrabold text-white text-base">
              Clientes Satisfeitos
            </span>
            <span className="text-xs text-gray-400 mt-0.5 font-mono uppercase tracking-wider">
              Em toda a região
            </span>
          </div>

          {/* Indicator 3 */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white border border-white/10 font-sans font-bold text-xs uppercase">
              A&V
            </div>
            <span className="mt-2 font-sans font-extrabold text-white text-base">
              Atacado e Varejo
            </span>
            <span className="text-xs text-gray-400 mt-0.5 font-mono uppercase tracking-wider">
              As melhores opções
            </span>
          </div>
        </motion.div>
      </div>

      {/* Decorative subtle floating line design details */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#F36B21]/50 to-transparent" />
    </section>
  );
}
