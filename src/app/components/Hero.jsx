'use client';

import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from 'react-icons/fa';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-blue-400">
              Available for opportunities
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold tracking-tighter text-white leading-none">
              Anus Paul
            </h1>
            
            <div className="text-2xl md:text-3xl text-slate-400 font-light">
              Full-Stack Developer
            </div>
            
            <p className="text-lg text-slate-300 max-w-md">
              Building scalable web applications with the <span className="text-blue-400">MERN Stack</span> and <span className="text-blue-400">Next.js</span>. 
              Passionate about clean code, real-time features, and delightful user experiences.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="btn btn-primary px-8 py-3 text-lg font-medium flex items-center gap-2"
            >
              View My Work
            </a>
            
            <a
              href="/Anuj-Resume.pdf"
              className="btn btn-outline px-8 py-3 text-lg font-medium flex items-center gap-2 border-slate-600 hover:border-slate-500"
              download
            >
              <FaDownload /> Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 text-3xl pt-4">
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
              href="https://twitter.com/anujpaul_dev"
              target="_blank"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Right Side - Profile Image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="w-80 h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden border-4 border-slate-700 shadow-2xl">
              {/* Replace with your actual photo path */}
              <Image
                src="/profile-photo.jpg" // Put your photo in public folder
                alt="Anus Paul"
                width={400}
                height={400}
                className="object-cover w-full h-full"
                priority
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white px-6 py-2 rounded-2xl font-medium shadow-xl">
              MERN + Next.js
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
        <div className="text-sm tracking-widest">SCROLL TO EXPLORE</div>
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-slate-500 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;