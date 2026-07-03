import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Sparkles, MessageSquare, Check, TrendingDown } from "lucide-react";
import { TIMELINE_EVENTS } from "../data";

export default function WhyChooseUs() {
  // Stagger nodes animation helper
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const nodeVariants = {
    hidden: (index: number) => ({
      opacity: 0,
      x: index % 2 === 0 ? -40 : 40,
      y: 20,
    }),
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  // Select appropriate icons for timeline
  const getTimelineIcon = (index: number) => {
    switch (index) {
      case 0:
        return <MessageSquare size={18} />;
      case 1:
        return <Sparkles size={18} />;
      case 2:
        return <TrendingDown size={18} />;
      case 3:
        return <Check size={18} />;
      case 4:
        return <ShieldCheck size={18} />;
      default:
        return <ShieldCheck size={18} />;
    }
  };

  return (
    <section id="porque-selo" className="py-24 bg-[#151515] relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-[#F36B21]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Por que Escolher a Selo Brasil?
          </div>
          
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            NOSSOS PILARES DE CONFIANÇA
          </h2>
          
          <p className="mt-4 text-gray-400 font-sans text-base sm:text-lg">
            Muito mais do que vender importados, construímos parcerias sólidas baseadas em transparência, qualidade e foco na satisfação.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Central Vertical Line (visible on md screens and up) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#F36B21] via-white/10 to-transparent hidden md:block" />

          {/* Staggered Timeline Nodes */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12 md:space-y-16 relative"
          >
            {TIMELINE_EVENTS.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={event.id}
                  custom={index}
                  variants={nodeVariants}
                  className={`flex flex-col md:flex-row items-center justify-between relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Outer spacer to push content properly on side of center line */}
                  <div className="w-full md:w-[45%] hidden md:block" />

                  {/* Central Node Indicator */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#151515] border-2 border-[#F36B21] flex items-center justify-center text-[#F36B21] z-20 shadow-lg hidden md:flex">
                    {getTimelineIcon(index)}
                  </div>

                  {/* Card Block */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="w-full md:w-[45%] bg-[#333333]/25 backdrop-blur-md border border-white/5 rounded-2xl p-6 sm:p-8 hover:border-[#F36B21]/30 transition-all duration-300 relative"
                  >
                    {/* Tiny responsive node indicator for mobile screens */}
                    <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#F36B21] md:hidden" />

                    {/* Badge */}
                    <div className="inline-block px-2.5 py-1 rounded-md bg-[#F36B21]/10 text-[#F36B21] text-[10px] font-mono uppercase tracking-wider font-extrabold mb-3">
                      {event.badge}
                    </div>

                    {/* Title */}
                    <h3 className="font-sans font-extrabold text-lg sm:text-xl text-white tracking-tight">
                      {event.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-3 text-gray-400 font-sans text-xs sm:text-sm leading-relaxed">
                      {event.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
