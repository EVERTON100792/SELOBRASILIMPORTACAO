import React from "react";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "../data";
import AnimatedTestimonials from "./AnimatedTestimonials";

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-[#151515] relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#F36B21]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-white/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F36B21]/10 border border-[#F36B21]/20 text-[#F36B21] text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] animate-ping" />
            Depoimentos Reais
          </div>
          
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            QUEM COMPRA, RECOMENDA
          </h2>
          
          <p className="mt-4 text-gray-400 font-sans text-base sm:text-lg">
            A satisfação dos nossos clientes é o nosso maior selo de qualidade.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <AnimatedTestimonials testimonials={TESTIMONIALS} />
        </motion.div>
      </div>
    </section>
  );
}
