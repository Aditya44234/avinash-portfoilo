'use client';

import { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface CounterProps {
  value: number;
  label: string;
  suffix?: string;
}

function Counter({ value, label, suffix = '' }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!inView) return;

    const duration = 2000;
    const increment = value / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass p-8 rounded-xl text-center group hover:border-cyan-400/50 transition-all duration-300"
    >
      <p className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">
        {count}
        {suffix}
      </p>
      <p className="text-slate-300 mt-2 text-sm md:text-base">{label}</p>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          About <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">Me</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-lg text-slate-300 leading-relaxed">
              I&apos;m a <span className="text-blue-400 font-semibold">BE Information Technology</span> graduate from SPPU
              with a <span className="text-cyan-400 font-semibold">CGPA of 8.26</span>, combining academic excellence with
              hands-on experience building production-grade applications.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              Currently interning at <span className="text-blue-400 font-semibold">SIGMAVALUE</span>, I work across the full
              stack daily—<span className="text-cyan-400 font-semibold">Django, React, PostgreSQL, and AWS</span>. My passion
              lies in crafting clean APIs, building scalable backends, and transforming raw data into actionable insights.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              From optimizing REST APIs to designing intuitive user interfaces, I&apos;m driven by the challenge of solving
              complex problems and delivering solutions that users love.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <Counter value={4} label="Projects Built" suffix="+" />
            <Counter value={1} label="Year of Coding" suffix="+" />
            <Counter value={8} label="CGPA" suffix=".26" />
            <Counter value={2} label="Certifications" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
