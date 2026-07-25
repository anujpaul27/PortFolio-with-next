'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import Image from 'next/image';
import Link from 'next/link';

const Projects = () => {
  const projects = [
    {
      id: 'linkup',
      title: 'LinkUp - Social Media Platform',
      description:
        'A feature-rich full-stack social media application with real-time messaging, posts, friends system, and modern UI animations.',
      image: '/projects/linkup.jpg', // Add your screenshot in public/projects/
      tech: ['React.js', 'Node.js', 'MongoDB', 'Firebase Auth', 'Framer Motion', 'Tailwind'],
      live: 'https://linkup-f4145.web.app/',
      github: 'https://github.com/anujpaul27/LinkUp-Social-Media',
      featured: false,
    },
    {
      id: 'thinkshare',
      title: 'ThinkShare - Idea Sharing Platform',
      description:
        'A collaborative platform for sharing and discussing startup ideas with real-time search, authentication, and threaded comments.',
      image: '/projects/thinkshare.jpg',
      tech: ['Next.js 16', 'Express.js', 'MongoDB', 'BetterAuth', 'SWR', 'Framer Motion'],
      live: 'https://think-share-amber.vercel.app/',
      github: 'https://github.com/anujpaul27/ThinkShare-Client_Site',
      featured: false,
    },
    {
      id: 'book-chimp',
      title: 'Modern full-stack book management platform',
      description:
        'BookChimp is a modern full-stack book management platform that enables users to discover, browse, and manage books through an intuitive and responsive interface. The application focuses on providing a seamless reading and book exploration experience with secure authentication and efficient data management.',
      image: '/projects/book-chimp.jpg',
      tech: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'react-icons'],
      live: 'https://bookchimp-frontend.onrender.com/', // Current site
      github: 'https://github.com/anujpaul27/BookChimp-Frontend',
      featured: false,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            A selection of projects that showcase my skills in full-stack development
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                
                {project.featured && (
                  <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                    Featured
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 bg-slate-800 text-slate-300 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="text-xs px-2.5 py-1 bg-slate-800 text-slate-400 rounded-full">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                      title="GitHub"
                    >
                      <FaGithub size={20} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                      title="Live Demo"
                    >
                      <FaExternalLinkAlt size={18} />
                    </a>
                  </div>

                  <Link
                    href={`/projects/${project.id}`}
                    className="flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    View Details
                    <FaArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;