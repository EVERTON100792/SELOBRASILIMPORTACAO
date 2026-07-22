import React from "react";
import { motion } from "motion/react";
import { MessageSquare, Calendar, ShieldCheck, TrendingUp } from "lucide-react";

export default function CTA() {
  const getWhatsAppLink = () => {
    const encodedText = encodeURIComponent(
      "Olá! Gostaria de falar com um atendente da Selo Brasil Importação para saber mais sobre os produtos e catálogos disponíveis."
    );
    return `https://wa.me/5543999999999?text=${encodedText}`;
  };

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-gradient-to-r from-[#F36B21]/10 to-transparent blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full blur-3xl pointer-events-none bg-[#F36B21]/5" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-b from-[#151515] to-black border border-white/5 rounded-3xl p-8 sm:p-16 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#F36B21]/5 via-transparent to-[#F36B21]/5 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(243,107,33,0.05)_0%,transparent_60%)] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F36B21]/10 border border-[#F36B21]/20 text-[#F36B21] text-xs font-mono uppercase tracking-widest"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] animate-ping" />
            Atendimento Rápido e Humanizado
          </motion.div>
          
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight mt-6 max-w-3xl mx-auto">
            Venha conhecer a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F36B21] to-[#FF8C32]">
              Selo Brasil Importação
            </span>
          </h2>
          
          <p className="mt-6 text-gray-300 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Seja para abastecer as prateleiras do seu negócio com preços de atacado imbatíveis ou para encontrar as melhores utilidades para o seu lar, nossa equipe está pronta para te atender.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-[#F36B21] to-[#FF8C32] rounded-2xl blur opacity-30 group-hover:opacity-60 transition-all duration-500" />
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-center gap-3 bg-[#F36B21] hover:bg-[#d55210] text-white px-10 py-5 rounded-2xl font-sans font-black text-lg transition-all duration-300 transform hover:-translate-y-1 shadow-xl hover:shadow-[#F36B21]/20 group"
              >
                <MessageSquare size={22} className="text-white group-hover:scale-110 transition-transform" />
                Falar pelo WhatsApp
              </a>
            </motion.div>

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
              <span className="hidden sm:inline text-white/10">•</span>
              <span className="flex items-center gap-1.5">
                <TrendingUp size={14} className="text-[#F36B21]" />
                Atacado e Varejo
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
