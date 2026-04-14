'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react';

export default function Hero() {
  const [displayedRole, setDisplayedRole] = useState('');
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'Full Stack Developer',
    'Django & React Engineer',
    'Data Science Enthusiast',
    'REST API Architect',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  // Typing animation
  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentRole = roles[currentRoleIndex];
      if (isDeleting) {
        if (displayedRole.length > 0) {
          setDisplayedRole(displayedRole.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      } else {
        if (displayedRole.length < currentRole.length) {
          setDisplayedRole(currentRole.slice(0, displayedRole.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [displayedRole, isDeleting, currentRoleIndex, roles]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Greeting */}
            <motion.p variants={itemVariants} className="text-blue-400 text-lg font-semibold">
              Hi, I&apos;m
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold text-white leading-tight"
            >
              <span>Avinash</span>{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Satalkar
              </span>
            </motion.h1>

            {/* Typing Role */}
            <motion.div variants={itemVariants} className="h-12">
              <p className="text-2xl md:text-3xl text-cyan-300 font-semibold">
                {displayedRole}
                <span className="animate-pulse">|</span>
              </p>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-slate-300 leading-relaxed max-w-md"
            >
              I build scalable web apps and data-driven solutions that make an impact. Currently
              interning at SIGMAVALUE, crafting production-grade applications with Django, React, and
              PostgreSQL.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 glow-blue"
              >
                View My Work
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Download size={20} />
                Download Resume
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex gap-4 pt-4"
            >
              <motion.a
                href="https://github.com/Aviii-24"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-blue-400 transition-colors"
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/avinash-satalkar"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-blue-400 transition-colors"
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a
                href="mailto:avinash.satalkar2406@gmail.com"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-blue-400 transition-colors"
              >
                <Mail size={24} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right - Profile Image with Orbiting Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center"
          >
            {/* Glowing Circle */}
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Outer Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-cyan-600/20 to-slate-900/30 rounded-full blur-2xl glow-blue"></div>

              {/* Profile Image Container */}
              <div className="absolute inset-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full p-1">
                <div className="w-full h-full bg-slate-900 rounded-full overflow-hidden flex items-center justify-center">
                  <motion.img
                    animate={{ scale: [0.95, 1, 0.95] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    src="/profile.jpg"
                    alt="Avinash Satalkar"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Orbiting Tech Badges */}
              <TechBadge position="top" label="Django" />
              <TechBadge position="right" label="React" />
              <TechBadge position="bottom" label="Python" />
              <TechBadge position="left" label="AWS" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TechBadge({ position, label }: { position: string; label: string }) {
  const positionClasses = {
    top: 'top-0 left-1/2 -translate-x-1/2',
    right: 'right-0 top-1/2 -translate-y-1/2',
    bottom: 'bottom-0 left-1/2 -translate-x-1/2',
    left: 'left-0 top-1/2 -translate-y-1/2',
  };

  const rotationVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: 'linear',
      },
    },
  };

  return (
    <motion.div
      className={`absolute ${positionClasses[position as keyof typeof positionClasses]} w-20 h-20`}
      variants={rotationVariants}
      animate="animate"
      style={{ transformOrigin: 'center' }}
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="w-full h-full bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg glow-blue cursor-pointer"
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
