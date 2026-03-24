'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function CinematicOverlays() {
  const { scrollYProgress } = useScroll();

  // 1. HERO (0-15%)
  const opHero = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const yHero = useTransform(scrollYProgress, [0, 0.15], [0, -60]);
  const blurHero = useTransform(scrollYProgress, [0, 0.1, 0.15], ["blur(0px)", "blur(4px)", "blur(12px)"]);
  const scaleHero = useTransform(scrollYProgress, [0, 0.15], [1, 1.05]);
  
  // 2. ENGINEERING REVEAL (15-40%)
  const opEng = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.40], [0, 1, 1, 0]);
  const yEng = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.40], [60, 0, 0, -60]);
  const blurEngIn = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.40], ["blur(12px)", "blur(0px)", "blur(0px)", "blur(12px)"]);

  // 3. PERFORMANCE & POWERTRAIN (40-65%)
  const opPerf = useTransform(scrollYProgress, [0.40, 0.45, 0.60, 0.65], [0, 1, 1, 0]);
  const yPerf = useTransform(scrollYProgress, [0.40, 0.45, 0.60, 0.65], [60, 0, 0, -60]);
  const blurPerf = useTransform(scrollYProgress, [0.40, 0.45, 0.60, 0.65], ["blur(12px)", "blur(0px)", "blur(0px)", "blur(12px)"]);

  // 4. HANDLING & CONTROL (65-85%)
  const opHand = useTransform(scrollYProgress, [0.65, 0.70, 0.80, 0.85], [0, 1, 1, 0]);
  const yHand = useTransform(scrollYProgress, [0.65, 0.70, 0.80, 0.85], [60, 0, 0, -60]);
  const blurHand = useTransform(scrollYProgress, [0.65, 0.70, 0.80, 0.85], ["blur(12px)", "blur(0px)", "blur(0px)", "blur(12px)"]);

  // 5. REASSEMBLY & CTA (85-100%)
  const opEnd = useTransform(scrollYProgress, [0.85, 0.90, 1], [0, 1, 1]);
  const yEnd = useTransform(scrollYProgress, [0.85, 0.90, 1], [60, 0, 0]);
  const blurEnd = useTransform(scrollYProgress, [0.85, 0.90, 1], ["blur(12px)", "blur(0px)", "blur(0px)"]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      
      {/* 1. HERO - Pushed to the bottom to avoid the car's center mask */}
      <motion.div 
        style={{ opacity: opHero, y: yHero, filter: blurHero, scale: scaleHero }}
        className="absolute inset-x-0 bottom-[12%] flex flex-col items-center text-center px-4"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white uppercase drop-shadow-[0_0_25px_rgba(0,0,0,1)]">
          Mercedes-AMG
        </h1>
        <p className="mt-4 text-lg md:text-xl text-[#ffffff] tracking-wide font-medium drop-shadow-md">
          Engineered to dominate.
        </p>
        <p className="mt-2 text-xs md:text-sm text-[#C0C0C0] max-w-md mx-auto uppercase tracking-widest">
          Precision performance crafted for those who demand more.
        </p>
      </motion.div>

      {/* 2. ENGINEERING REVEAL - Top Left safe zone */}
      <motion.div 
        style={{ opacity: opEng, y: yEng, filter: blurEngIn }}
        className="absolute left-[5%] md:left-[8%] top-[20%] flex flex-col items-start px-4 max-w-md"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 drop-shadow-[0_0_20px_rgba(0,0,0,0.9)]">
          Precision in<br/>every component.
        </h2>
        <div className="space-y-4 text-white text-sm md:text-base font-light drop-shadow-lg">
          <p className="pl-4 border-l border-[#00FFC6] tracking-wider bg-black/20 p-2 rounded-r-lg backdrop-blur-sm">
            Handcrafted engineering meets aerodynamic perfection.
          </p>
          <p className="pl-4 border-l border-white/30 tracking-wider bg-black/20 p-2 rounded-r-lg backdrop-blur-sm">
            Every element designed for balance, control, and speed.
          </p>
        </div>
      </motion.div>

      {/* 3. PERFORMANCE & POWERTRAIN - Bottom Right safe zone */}
      <motion.div 
        style={{ opacity: opPerf, y: yPerf, filter: blurPerf }}
        className="absolute right-[5%] md:right-[8%] bottom-[20%] flex flex-col items-end px-4 text-right max-w-lg"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 drop-shadow-[0_0_20px_rgba(0,0,0,0.9)] text-[#00FFC6]">
          Unleashed<br/>performance.
        </h2>
        <ul className="space-y-4 text-white text-sm md:text-base font-light list-none drop-shadow-lg">
          <li className="flex items-center justify-end gap-4 group">
            <span className="bg-black/20 px-3 py-1.5 rounded-l-lg backdrop-blur-sm tracking-widest">AMG-tuned engine delivering raw power.</span>
            <span className="w-1.5 h-1.5 bg-[#00FFC6] rounded-full shadow-[0_0_10px_rgba(0,255,198,0.8)]"></span>
          </li>
          <li className="flex items-center justify-end gap-4 group">
            <span className="bg-black/20 px-3 py-1.5 rounded-l-lg backdrop-blur-sm tracking-widest">Dynamic torque distribution in real time.</span>
            <span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span>
          </li>
          <li className="flex items-center justify-end gap-4 group">
            <span className="bg-black/20 px-3 py-1.5 rounded-l-lg backdrop-blur-sm tracking-widest">Engineered for track and street dominance.</span>
            <span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span>
          </li>
        </ul>
      </motion.div>

      {/* 4. HANDLING & CONTROL - Bottom Left safe zone */}
      <motion.div 
        style={{ opacity: opHand, y: yHand, filter: blurHand }}
        className="absolute left-[5%] md:left-[8%] bottom-[20%] flex flex-col items-start px-4 text-left max-w-md"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 drop-shadow-[0_0_20px_rgba(0,0,0,0.9)]">
          Control at<br/>every curve.
        </h2>
        <div className="text-white font-light tracking-widest space-y-2 drop-shadow-lg bg-black/20 p-6 rounded-lg backdrop-blur-md border border-white/10">
          <p className="text-sm border-b border-white/10 pb-4">
            Adaptive suspension responds instantly.
          </p>
          <p className="text-sm pt-2 text-[#C0C0C0]">
            Precision braking meets unmatched stability.
          </p>
        </div>
      </motion.div>

      {/* 5. REASSEMBLY & CTA - Top Center safe zone */}
      <motion.div 
        style={{ opacity: opEnd, y: yEnd, filter: blurEnd }}
        className="absolute inset-x-0 top-[20%] flex flex-col items-center text-center px-4 pointer-events-auto"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-4 drop-shadow-[0_0_30px_rgba(0,0,0,1)]">
          Power. Precision. Presence.
        </h1>
        <p className="text-lg text-[#ffffff] uppercase tracking-[0.3em] font-medium mb-12 drop-shadow-xl text-[#00FFC6]">
          The future of performance is here.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 items-center">
          <button className="px-12 py-4 bg-white text-black font-semibold tracking-[0.2em] uppercase text-xs rounded-full hover:scale-105 hover:bg-[#00FFC6] transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(0,255,198,0.5)]">
            Explore AMG
          </button>
          <button className="px-12 py-4 bg-transparent border border-white/30 text-white font-medium tracking-[0.2em] uppercase text-xs rounded-full hover:bg-white/10 hover:border-white transition-all duration-500 backdrop-blur-sm">
            View specifications
          </button>
        </div>
      </motion.div>

    </div>
  );
}
