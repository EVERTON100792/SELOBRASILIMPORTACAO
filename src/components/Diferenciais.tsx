import React from "react";
import { motion } from "motion/react";
import { DIFFERENTIALS } from "../data";
import LucideIcon from "./LucideIcon";
import { BentoGrid, BentoCard } from "./BentoGrid";

export default function Diferenciais() {
  return (
    <section
      id="diferenciais"
      className="py-24 bg-[#151515] relative overflow-hidden"
    >
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-[#F36B21]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-white/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="w-full"
        >
          <BentoGrid>
            {DIFFERENTIALS.map((dif, index) => (
              <motion.div
                key={dif.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <BentoCard
                  icon={<LucideIcon name={dif.iconName} size={22} className="stroke-[1.75]" />}
                  title={dif.title}
                  description={dif.description}
                />
              </motion.div>
            ))}
          </BentoGrid>
        </motion.div>
      </div>
    </section>
  );
}
