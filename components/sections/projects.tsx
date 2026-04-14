'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'SAMSTRACK',
    date: 'Oct 2025',
    description: 'Full-stack Attendance Management System with real-time tracking, role-based access control, secure CRUD operations, and seamless API integration',
    tags: ['Django REST', 'ReactJS', 'SQLite'],
    github: 'https://github.com/Aviii-24/SAMSTRACK',
    image: '/project1.jpg',
  },
  {
    title: 'INVENTORIA',
    date: 'Sept 2025',
    description: 'Interactive product dashboard with secure authentication, dynamic CRUD workflows, Django ORM optimization, and enterprise-ready role-based access',
    tags: ['Django', 'MySQL', 'Jinja2'],
    github: 'https://github.com/Aviii-24/INVENTORIA',
    image: '/project2.jpg',
  },
  {
    title: 'HEALTHCARE MANAGEMENT API',
    date: 'Aug 2025',
    description: 'Scalable Healthcare API with JWT authentication, role-based endpoints, patient/doctor/consultation management, and modular backend architecture',
    tags: ['Django', 'DRF', 'PostgreSQL', 'JWT'],
    github: 'https://github.com/Aviii-24/Healthcare-API',
    image: '/project3.jpg',
  },
  {
    title: 'NETFLIX DATA ANALYSIS',
    date: 'May 2025',
    description: 'Interactive Power BI dashboard from cleaned Netflix data, delivering actionable business insights through advanced data visualization techniques',
    tags: ['Power BI', 'Python', 'CSV'],
    link: '#',
    image: '/project1.jpg',
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4 text-white"
        >
          Things I&apos;ve{' '}
          <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">
            Built
          </span>
        </motion.h2>
        <p className="text-center text-slate-400 mb-16 text-lg">
          Showcasing my best work in full stack development and data science
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -10 }}
              className="group glass border border-slate-700/50 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-slate-800">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-end p-4 gap-2">
                  {project.github && (
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition-colors"
                    >
                      <Github size={20} />
                    </motion.a>
                  )}
                  {project.link && (
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-white transition-colors"
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 space-y-4">
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs text-slate-400 whitespace-nowrap">{project.date}</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 bg-slate-800/50 border border-slate-700 rounded-full text-xs text-slate-300 hover:bg-blue-600/20 hover:border-blue-500/50 transition-all duration-200"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
