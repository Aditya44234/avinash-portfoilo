'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Full Stack Developer Intern',
      company: 'SIGMAVALUE',
      location: 'Pune, Maharashtra',
      period: 'Dec 2025 – Present',
      description: [
        'Enhanced production-grade web apps with Django, DRF, React.js, and PostgreSQL',
        'Improved REST API performance, backend logic, and frontend efficiency',
        'Managed continuous deployment via AWS Elastic Beanstalk and GitHub',
        'Handled PostgreSQL database management via pgAdmin',
      ],
      tags: ['Django', 'DRF', 'React', 'PostgreSQL', 'AWS', 'GitHub'],
      logo: '/sigmavalue-logo.jpg',
    },
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          Where I&apos;ve{' '}
          <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">
            Worked
          </span>
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="glass p-6 md:p-8 rounded-xl border border-slate-700/50 group hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Company Logo */}
                <div className="md:col-span-1 flex items-center justify-center">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    src={exp.logo}
                    alt={exp.company}
                    className="w-24 h-24 rounded-lg object-cover border border-slate-700"
                  />
                </div>

                {/* Experience Details */}
                <div className="md:col-span-3 space-y-4">
                  {/* Title and Company */}
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                    <p className="text-xl text-blue-400 font-semibold mt-1">{exp.company}</p>
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-col sm:flex-row gap-4 text-slate-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <ul className="space-y-2">
                    {exp.description.map((bullet, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        className="flex gap-3 text-slate-300"
                      >
                        <span className="text-cyan-400 font-bold mt-1">›</span>
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {exp.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 bg-blue-600/20 border border-blue-500/50 rounded-full text-sm text-blue-300 hover:bg-blue-600/40 transition-all duration-200"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline Connector */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 1 }}
          className="absolute left-1/2 transform -translate-x-1/2 w-1 h-40 bg-gradient-to-b from-blue-500/20 to-cyan-500/20 rounded-full hidden md:block"
          style={{ top: '50%' }}
        ></motion.div>
      </div>
    </section>
  );
}
