import React from "react";
import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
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

  return (
    <section id="depoimentos" className="py-24 bg-[#151515] relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#F36B21]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-white/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F36B21]/10 border border-[#F36B21]/20 text-[#F36B21] text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] animate-ping" />
            Depoimentos Reais
          </div>
          
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            QUEM COMPRA, RECOMENDA
          </h2>
          
          <p className="mt-4 text-gray-400 font-sans text-base sm:text-lg">
            A satisfação dos nossos clientes é o nosso maior selo de qualidade. Veja o que dizem sobre nossa loja física e atendimento.
          </p>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {TESTIMONIALS.map((test) => (
            <motion.div
              key={test.id}
              variants={itemVariants}
              whileHover={{ y: -6, borderColor: "rgba(243,107,33,0.3)" }}
              className="bg-[#333333]/25 backdrop-blur-md border border-white/5 p-8 rounded-2xl flex flex-col justify-between transition-all duration-300"
            >
              <div>
                {/* Quotation Icon and Rating */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-0.5 text-[#F36B21]">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={28} className="text-[#F36B21]/25 stroke-[1.5]" />
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-300 font-sans text-sm sm:text-base italic leading-relaxed">
                  "{test.text}"
                </p>
              </div>

              {/* User Identity info */}
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-4">
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#F36B21]/50"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-sans font-bold text-base text-white">
                    {test.name}
                  </h4>
                  <p className="font-sans text-xs text-gray-400 mt-0.5">
                    {test.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
