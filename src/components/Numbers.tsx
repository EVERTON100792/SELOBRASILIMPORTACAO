import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { STATS } from "../data";

function AnimatedCounter({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalSteps = 50;
      const stepTime = (duration * 1000) / totalSteps;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        const progress = step / totalSteps;
        // Ease-out quad formula
        const current = Math.floor(end * (progress * (2 - progress)));
        
        if (step >= totalSteps) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(current);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Numbers() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#151515] to-[#121212] border-y border-white/5 relative overflow-hidden">
      {/* Background orange glowing bar in center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-0.5 bg-gradient-to-r from-transparent via-[#F36B21]/15 to-transparent blur-sm pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center"
        >
          {STATS.map((stat) => {
            const isRating = stat.id === "stat-rating";
            
            return (
              <motion.div
                key={stat.id}
                variants={itemVariants}
                className="flex flex-col items-center group"
              >
                {/* Numeric Display */}
                <div className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-white tracking-tighter flex items-center justify-center">
                  {/* Plus suffix for some numbers */}
                  {!isRating && stat.id !== "stat-commitment" && (
                    <span className="text-[#F36B21] mr-0.5 select-none font-display font-light">+</span>
                  )}
                  
                  {isRating ? (
                    <div className="flex items-center text-[#F36B21]">
                      {/* Show 5 stars */}
                      <span className="text-white mr-2">5.0</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, idx) => (
                          <span key={idx} className="text-[#F36B21] text-2xl sm:text-3xl">★</span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      <AnimatedCounter value={stat.value} />
                      <span className="text-[#F36B21] ml-0.5 select-none font-display">
                        {stat.suffix}
                      </span>
                    </>
                  )}
                </div>

                {/* Stat Label */}
                <span className="mt-3 font-display font-black text-xs uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors duration-200">
                  {stat.label}
                </span>

                {/* Subtext description for context */}
                <span className="mt-1 font-mono text-[10px] text-gray-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Selo Brasil Importação
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
