'use client';

import { motion } from 'framer-motion';
import { Award, BookOpen } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'B.E. Information Technology',
      institution: 'SND College of Engineering (SPPU)',
      year: '2025',
      cgpa: 'CGPA: 8.26',
      description: 'Strong foundation in computer science with focus on software development and data structures',
    },
    {
      degree: 'HSC Science',
      institution: 'Swami Muktanand Jr. College',
      year: '2021',
      score: '87.83%',
      description: 'Completed higher secondary education with distinction',
    },
    {
      degree: 'SSC',
      institution: 'Swami Muktanand English Medium School',
      year: '2019',
      score: '85.20%',
      description: 'Completed secondary education with commendable performance',
    },
  ];

  const certifications = [
    {
      title: 'The Complete Python Bootcamp',
      issuer: 'Pierian Training',
      date: 'Jan 2025',
      description: 'Comprehensive Python programming course covering fundamentals to advanced concepts',
    },
    {
      title: 'Full-Stack Python Development with Data Science',
      issuer: 'The Kiran Academy',
      date: 'Oct 2025',
      description: 'In-depth full-stack development course integrating Python with web technologies and data science',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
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
    },
  };

  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          Education &{' '}
          <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">
            Certifications
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl font-bold text-white mb-8 flex items-center gap-2"
            >
              <BookOpen className="text-blue-400" size={28} />
              Education
            </motion.h3>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="glass p-6 rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 relative pl-8"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-3 top-8 w-5 h-5 bg-blue-600 rounded-full border-2 border-slate-900"></div>

                  <h4 className="text-lg font-bold text-blue-400 mb-1">{edu.degree}</h4>
                  <p className="text-slate-300 font-semibold mb-2">{edu.institution}</p>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-sm text-slate-400">{edu.year}</span>
                    <span className="text-sm text-cyan-400 font-semibold">{edu.cgpa || edu.score}</span>
                  </div>
                  <p className="text-sm text-slate-400">{edu.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Certifications */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl font-bold text-white mb-8 flex items-center gap-2"
            >
              <Award className="text-cyan-400" size={28} />
              Certifications
            </motion.h3>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, rotateY: 5 }}
                  className="glass p-6 rounded-xl border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300"
                  style={{ perspective: '1000px' }}
                >
                  <motion.div
                    whileHover={{ rotateY: 2 }}
                    className="space-y-2"
                  >
                    <h4 className="text-lg font-bold text-cyan-400">{cert.title}</h4>
                    <p className="text-slate-300 font-semibold">{cert.issuer}</p>
                    <span className="inline-block text-sm text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full mt-2">
                      {cert.date}
                    </span>
                    <p className="text-sm text-slate-400 pt-2">{cert.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
