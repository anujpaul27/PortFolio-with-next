"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from "react-icons/fa";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-blue-400">
              Available for opportunities
            </div>

            <h1 className="text-6xl md:text-7xl font-bold tracking-tighter text-white leading-none">
              Anuj Paul
            </h1>

            <div className="text-2xl md:text-3xl text-slate-400 font-light">
              Full-Stack Developer
            </div>

            <p className="text-lg text-slate-300 max-w-md">
              Building scalable web applications with the{" "}
              <span className="text-blue-400">MERN Stack</span> and{" "}
              <span className="text-blue-400">Next.js</span>.
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="btn btn-primary px-8 py-3 text-lg font-medium flex items-center gap-2"
            >
              View My Work
            </a>
            <a
              href="https://drive.google.com/file/d/1ZRA0fgnmLytMHwq5VrRAxW-nBfq1mUgR/view?usp=sharing"
              className="btn  px-8 py-3 text-lg font-medium flex items-center gap-2 border-slate-600"
              download
            >
              <FaDownload /> Download Resume
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex gap-6 text-3xl pt-4"
          >
            <a
              href="https://github.com/anujpaul27"
              target="_blank"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/anujpaul28"
              target="_blank"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <FaLinkedin />
            </a>
            <a
              href="#"
              target="_blank"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <FaTwitter />
            </a>
          </motion.div>
        </div>

        {/* Right Side - Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative">
            <div className="w-80 h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden border-4 border-slate-700 shadow-2xl">
              <Image
                src="/projects/profile-photo.jpg"
                alt="Anuj Paul"
                width={400}
                height={400}
                className="object-cover w-full h-full"
                priority
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white px-6 py-2 rounded-2xl font-medium shadow-xl">
              MERN + Next.js
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
