import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "../data";

function FAQAccordionItem({ question, answer, isOpen, onToggle }: {
  key?: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-white/5 py-4 sm:py-6">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left py-2 font-display font-bold text-base sm:text-lg text-white hover:text-[#F36B21] transition-colors duration-200 focus:outline-none group cursor-pointer"
      >
        <span className="pr-4 flex items-center gap-3">
          <HelpCircle size={18} className="text-[#F36B21] shrink-0 opacity-80 group-hover:opacity-100" />
          {question}
        </span>
        <span className={`transition-transform duration-300 shrink-0 text-gray-500 group-hover:text-[#F36B21] ${isOpen ? "rotate-180 text-[#F36B21]" : ""}`}>
          <ChevronDown size={20} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pt-2 pb-4 text-sm sm:text-base text-gray-400 font-sans leading-relaxed pl-7 max-w-4xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Open first by default

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#151515] relative overflow-hidden">
      {/* Background glow top right */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#F36B21]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F36B21]/10 border border-[#F36B21]/20 text-[#F36B21] text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] animate-pulse" />
            Suporte e Dúvidas
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase">
            PERGUNTAS FREQUENTES
          </h2>
          
          <p className="mt-4 text-gray-400 font-sans text-base sm:text-lg">
            Tem alguma dúvida sobre compras, entregas, atacado ou varejo? Reunimos as perguntas mais comuns para te ajudar.
          </p>
        </div>

        {/* Accordion container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-10"
        >
          {FAQ_ITEMS.map((item, index) => (
            <FAQAccordionItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
