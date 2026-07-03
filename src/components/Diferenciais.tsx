import React from "react";
import { motion } from "motion/react";
import { DIFFERENTIALS } from "../data";
import LucideIcon from "./LucideIcon";

export default function Diferenciais() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="diferenciais"
      className="py-24 bg-[#151515] relative overflow-hidden"
    >
      {/* Background ambient accents */}
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-[#F36B21]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-white/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F36B21]/10 border border-[#F36B21]/20 text-[#F36B21] text-xs font-mono uppercase tracking-widest mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] animate-ping" />
            Excelência no Serviço
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase"
          >
            NOSSOS DIFERENCIAIS
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-gray-400 font-sans text-base sm:text-lg"
          >
            Entenda por que a Selo Brasil Importação é a escolha preferida de lojistas e consumidores finais em toda a região.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {DIFFERENTIALS.map((dif) => (
            <motion.div
              key={dif.id}
              variants={cardVariants}
              whileHover={{
                y: -6,
                borderColor: "rgba(243, 107, 33, 0.5)",
                boxShadow: "0 10px 30px -10px rgba(243,107,33,0.15)",
              }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Icon Circle */}
                <div className="w-14 h-14 rounded-xl bg-[#333333] border border-white/5 flex items-center justify-center text-[#F36B21] mb-6 shadow-inner">
                  <LucideIcon name={dif.iconName} size={28} className="stroke-[1.75]" />
                </div>
                
                {/* Title */}
                <h3 className="font-sans font-bold text-xl text-white tracking-tight mb-3">
                  {dif.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-400 font-sans text-sm leading-relaxed">
                  {dif.description}
                </p>
              </div>

              {/* Decorative line on card hover */}
              <div className="mt-6 w-full h-0.5 bg-[#F36B21]/0 transition-colors duration-300 group-hover:bg-[#F36B21]/40" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
