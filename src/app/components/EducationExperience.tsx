'use client';

import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaCode } from 'react-icons/fa';

const EducationExperience = () => {
  const education = [
    {
      degree: 'Bachelor of Arts in Philosophy',
      institution: 'Sunamganj Govt College',
      period: 'Session: 2023 – 2024',
      description: 'Currently pursuing undergraduate studies with a focus on critical thinking and analytical skills.',
    },
  ];

  const experience = [
    {
      role: 'Full-Stack Developer Intern (Virtual)',
      company: 'CodeAlpha',
      type: 'Remote',
      period: 'May 2026 – Jun 2026',
      description:
        'Worked on real-world full-stack projects using the MERN stack. Gained hands-on experience in building scalable web applications, authentication systems, and RESTful APIs.',
      icon: <FaBriefcase className="text-blue-400" />,
    },
    {
      role: 'Competitive Programming',
      company: 'Codeforces & CodeChef',
      type: 'Self Learning',
      period: 'July 2025 – Dec 2026',
      description:
        'Solved 300+ algorithmic problems. Achieved max rating of 1031 on Codeforces and 2★ on CodeChef. Strengthened problem-solving and data structures & algorithms skills.',
      icon: <FaCode className="text-green-400" />,
    },
  ];

  return (
    <section id="experience" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education & Experience
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Education Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center">
                <FaGraduationCap className="text-blue-400 text-2xl" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Education</h3>
            </motion.div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-8 border-l-2 border-slate-700"
                >
                  <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-blue-500"></div>
                  <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-blue-500/40 transition-colors">
                    <h4 className="text-xl font-medium text-white">{edu.degree}</h4>
                    <p className="text-blue-400 mt-1">{edu.institution}</p>
                    <p className="text-sm text-slate-400 mt-1">{edu.period}</p>
                    <p className="text-slate-300 mt-3 text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center">
                <FaBriefcase className="text-blue-400 text-2xl" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Experience</h3>
            </motion.div>

            <div className="space-y-6">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative pl-8 border-l-2 border-slate-700"
                >
                  <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-blue-500"></div>
                  <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-blue-500/40 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-xl font-medium text-white">{exp.role}</h4>
                        <p className="text-blue-400 mt-1">
                          {exp.company} · <span className="text-slate-400">{exp.type}</span>
                        </p>
                      </div>
                      <div className="text-2xl">{exp.icon}</div>
                    </div>
                    <p className="text-sm text-slate-400 mt-1">{exp.period}</p>
                    <p className="text-slate-300 mt-3 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationExperience;