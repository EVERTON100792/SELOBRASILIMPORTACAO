import React from "react";
import { motion } from "motion/react";
import { MessageSquare, Calendar, ShieldCheck } from "lucide-react";

export default function CTA() {
  const getWhatsAppLink = () => {
    const encodedText = encodeURIComponent(
      "Olá! Gostaria de falar com um atendente da Selo Brasil Importação para saber mais sobre os produtos e catálogos disponíveis."
    );
    return `https://wa.me/5543999999999?text=${encodedText}`;
  };

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-gradient-to-r from-[#F36B21]/10 to-transparent blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-b from-[#151515] to-black border border-white/5 rounded-3xl p-8 sm:p-16 relative overflow-hidden shadow-2xl"
        >
          {/* Subtle inside gradient border */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F36B21]/5 via-transparent to-[#F36B21]/5 pointer-events-none" />

          {/* Heading */}
          <span className="text-xs font-mono uppercase tracking-widest text-[#F36B21] font-extrabold bg-[#F36B21]/10 px-3 py-1.5 rounded-full">
            Atendimento Rápido e Humanizado
          </span>
          
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight mt-6 max-w-3xl mx-auto">
            Venha conhecer a Selo Brasil Importação
          </h2>
          
          <p className="mt-6 text-gray-300 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Seja para abastecer as prateleiras do seu negócio com preços de atacado imbatíveis ou para encontrar as melhores utilidades para o seu lar, nossa equipe está pronta para te atender.
          </p>

          {/* Action buttons wrapper */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#F36B21] hover:bg-[#d55210] text-white px-10 py-5 rounded-2xl font-sans font-black text-lg transition-all duration-300 transform hover:-translate-y-1 shadow-xl hover:shadow-[#F36B21]/20 group"
            >
              <MessageSquare size={22} className="text-white group-hover:scale-110 transition-transform" />
              Falar pelo WhatsApp
            </a>

            {/* Quick trust notes under CTA */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center mt-8 text-xs text-gray-400 font-mono uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#F36B21]" />
                Resposta em poucos minutos
              </span>
              <span className="hidden sm:inline text-white/10">•</span>
              <span className="flex items-center gap-1.5">
                <Calendar size={14} className="text-[#F36B21]" />
                Atendimento de Seg. a Sáb.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
