import React from "react";
import { motion } from "motion/react";
import { Sparkles, MapPin, CheckCircle2 } from "lucide-react";
import showroomImg from "../assets/images/selo_store_showroom_1783030416572.jpg";

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-[#151515] relative overflow-hidden">
      {/* Subtle lines/grids in background */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Institutional Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-mono uppercase tracking-widest mb-6 w-fit">
              <Sparkles size={12} className="text-[#F36B21]" />
              Selo Brasil Importação
            </div>
            
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              TRADIÇÃO, QUALIDADE E <br />
              <span className="text-[#F36B21] drop-shadow-[0_2px_10px_rgba(243,107,33,0.15)]">COMPROMISSO REAL</span>
            </h2>
            
            <p className="mt-6 text-gray-300 font-sans text-base leading-relaxed">
              Fundada em <strong>Rolândia - Paraná</strong>, a Selo Brasil Importação consolidou-se como um porto seguro de sofisticação e preço justo para toda a região. Nós acreditamos que a importação inteligente traz ao mercado regional soluções de alto nível que facilitam a vida de famílias e agregam valor a empreendimentos locais.
            </p>
            
            <p className="mt-4 text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
              Trabalhamos com fornecedores internacionais auditados e selecionados minuciosamente. Isso significa que, do menor brinde até o mais sofisticado produto eletrônico, cada lote obedece a rígidas especificações técnicas de qualidade e utilidade.
            </p>

            {/* List of values */}
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-[#F36B21] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans font-bold text-base text-white">Transparência Total</h4>
                  <p className="text-sm text-gray-400 mt-1">Garantia jurídica e fiscal com emissão de notas fiscais para lojistas e pessoa física.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-[#F36B21] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans font-bold text-base text-white">Curadoria Humana</h4>
                  <p className="text-sm text-gray-400 mt-1">Todos os produtos são inspecionados por nossa equipe antes de irem para a prateleira.</p>
                </div>
              </div>
            </div>

            {/* Location badge */}
            <div className="mt-10 p-4 rounded-xl bg-[#333333]/30 border border-white/5 flex items-center gap-3 w-fit">
              <div className="w-10 h-10 rounded-lg bg-[#F36B21]/10 flex items-center justify-center text-[#F36B21]">
                <MapPin size={20} />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-semibold text-xs text-gray-400 uppercase tracking-wider">Sede Física</span>
                <span className="font-sans font-bold text-sm text-white">Rolândia, Paraná - Brasil</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Image of Shop */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Elegant framing accents */}
            <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-[#F36B21] pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-white/30 pointer-events-none" />
            
            {/* Glowing spot behind image */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-[#F36B21]/10 to-transparent blur-2xl rounded-2xl pointer-events-none" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 group aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
              <img
                src={showroomImg}
                alt="Selo Brasil Showroom Interno"
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              
              {/* Floating micro info tag */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <div>
                  <p className="font-sans font-bold text-sm text-white">Showroom Oficial</p>
                  <p className="text-xs text-gray-400 mt-0.5">Visite-nos em Rolândia, PR</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-[#F36B21] animate-ping" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
