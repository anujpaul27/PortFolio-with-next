'use client';

import { motion } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFire,
} from 'react-icons/fa';
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiFramer,
  SiSocketdotio,
  SiVercel,
  SiCplusplus,
} from 'react-icons/si';
import { TbBrandCpp } from 'react-icons/tb';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'HTML5', level: 95, icon: <FaHtml5 className="text-orange-500" /> },
        { name: 'CSS3', level: 90, icon: <FaCss3Alt className="text-blue-500" /> },
        { name: 'JavaScript', level: 92, icon: <FaJs className="text-yellow-400" /> },
        { name: 'React.js', level: 90, icon: <FaReact className="text-cyan-400" /> },
        { name: 'Next.js', level: 88, icon: <SiNextdotjs className="text-white" /> },
        { name: 'Tailwind CSS', level: 93, icon: <SiTailwindcss className="text-sky-400" /> },
        { name: 'Framer Motion', level: 85, icon: <SiFramer className="text-pink-500" /> },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 88, icon: <FaNodeJs className="text-green-500" /> },
        { name: 'Express.js', level: 85, icon: <SiExpress className="text-gray-300" /> },
        { name: 'MongoDB / Mongoose', level: 87, icon: <SiMongodb className="text-green-600" /> },
        { name: 'Firebase', level: 82, icon: <FaFire className="text-orange-400" /> },
        { name: 'Socket.io', level: 80, icon: <SiSocketdotio className="text-white" /> },
        { name: 'BetterAuth', level: 78, icon: <FaNodeJs className="text-blue-400" /> },
      ],
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git & GitHub', level: 90, icon: <FaGithub className="text-white" /> },
        { name: 'VS Code', level: 95, icon: <FaGitAlt className="text-blue-500" /> },
        { name: 'Vercel', level: 88, icon: <SiVercel className="text-white" /> },
        { name: 'Cloudinary', level: 80, icon: <FaFire className="text-blue-400" /> },
        { name: 'C / C++', level: 85, icon: <SiCplusplus className="text-blue-600" /> },
        { name: 'DSA', level: 88, icon: <TbBrandCpp className="text-purple-400" /> },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-24 bg-slate-950">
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
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="space-y-16">
          {skillCategories.map((category, catIndex) => (
            <div key={category.title}>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-semibold text-blue-400 mb-8"
              >
                {category.title}
              </motion.h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/40 transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-3xl">{skill.icon}</div>
                      <div>
                        <h4 className="text-white font-medium">{skill.name}</h4>
                        <span className="text-sm text-slate-400">{skill.level}%</span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;