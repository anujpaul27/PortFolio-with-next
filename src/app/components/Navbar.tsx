'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BsGithub, BsTwitter } from 'react-icons/bs';
import { FaLinkedin } from 'react-icons/fa6';
import { DiGithub } from 'react-icons/di';
import { LiaLinkedin } from 'react-icons/lia';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  // Smooth scroll handler
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const navbarHeight = 64; // Adjust based on your navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
    
    setIsOpen(false); // Close mobile menu
  };

  return (
    <nav className="navbar bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 gap-40 ">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
              AP
            </div>
            <div>
              <div className="font-semibold text-xl tracking-tight text-white">Anus Paul</div>
              <div className="text-xs text-slate-400 -mt-1">Full-Stack Developer</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="text-slate-300 hover:text-white transition-colors font-medium cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social Icons & Resume */}
          <div className="hidden md:flex items-center gap-4">
            
            
            <a
              href="/Anuj-Resume.pdf"
              className="btn btn-primary btn-sm px-6 text-sm font-medium"
              download
            >
              Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-400 hover:text-white transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-6 border-t border-slate-800 bg-slate-950">
            <div className="flex flex-col gap-4 text-lg px-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className="text-slate-300 hover:text-white py-3 transition-colors border-b border-slate-800 last:border-none"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-6 flex gap-6">
                <a href="https://github.com/anujpaul27" target="_blank" className="text-slate-400 hover:text-white">
                  <DiGithub size={24} />
                </a>
                <a href="https://linkedin.com/in/anujpaul28" target="_blank" className="text-slate-400 hover:text-white">
                  <FaLinkedin size={24} />
                </a>
              </div>
              <a
                href="/Anuj-Resume.pdf"
                className="btn btn-primary mt-4 w-full text-center"
                download
              >
                Download Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;