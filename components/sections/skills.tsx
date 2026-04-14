'use client';

import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'SQL', 'C++', 'Java'],
  },
  {
    title: 'Frameworks',
    skills: ['Django', 'DRF', 'React', 'Bootstrap', 'Next.js'],
  },
  {
    title: 'Libraries & Tools',
    skills: ['NumPy', 'Pandas', 'Scikit-learn', 'Seaborn', 'Tailwind CSS'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    title: 'DevOps & Cloud',
    skills: ['Git/GitHub', 'Docker', 'AWS', 'Elastic Beanstalk'],
  },
  {
    title: 'Tools',
    skills: ['Postman', 'PgAdmin', 'Power BI', 'VS Code', 'Jupyter'],
  },
];

const topSkills = [
  { name: 'Django', proficiency: 95 },
  { name: 'React', proficiency: 90 },
  { name: 'Python', proficiency: 92 },
  { name: 'PostgreSQL', proficiency: 88 },
  { name: 'AWS', proficiency: 85 },
];

export default function Skills() {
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
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4 text-white"
        >
          Tech Stack &{' '}
          <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">
            Expertise
          </span>
        </motion.h2>
        <p className="text-center text-slate-400 mb-16 text-lg">
          Technologies and tools I&apos;ve mastered through hands-on experience
        </p>

        {/* Skill Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02, borderColor: 'rgba(59, 130, 246, 0.5)' }}
              className="glass p-6 rounded-xl border border-slate-700/50 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-blue-400 mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.1 }}
                    className="px-3 py-1 bg-slate-800/50 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500 rounded-full text-sm text-slate-300 hover:text-blue-300 transition-all duration-200 cursor-pointer"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Top Skills with Progress Bars */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass p-8 md:p-12 rounded-xl border border-slate-700/50"
        >
          <h3 className="text-2xl font-bold text-white mb-8">
            Core <span className="text-cyan-400">Proficiencies</span>
          </h3>

          <div className="space-y-8">
            {topSkills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-300 font-semibold">{skill.name}</span>
                  <span className="text-blue-400 font-bold">{skill.proficiency}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-lg glow-blue"
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
