import React from 'react';
import { FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="glass-effect border-t border-teal-500/20 py-12 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Main footer content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-ocean-600 rounded-lg flex items-center justify-center text-white text-lg font-bold">
                🗼
              </div>
              <span className="text-xl font-bold gradient-text">Nenglia</span>
            </div>
            <p className="text-gray-400 text-sm">
              Software Developer yang bersemangat dalam membangun solusi digital yang berdampak.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-white mb-4">Navigasi</h3>
            <div className="space-y-2">
              {[
                { label: 'Tentang', href: '#about' },
                { label: 'Keahlian', href: '#skills' },
                { label: 'Proyek', href: '#projects' },
                { label: 'Kontak', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-400 hover:text-teal-300 transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div>
            <h3 className="font-bold text-white mb-4">Statistik</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Proyek Selesai</span>
                <span className="text-teal-300 font-semibold">6+</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Tech Stack</span>
                <span className="text-teal-300 font-semibold">15+</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Jam Coding</span>
                <span className="text-teal-300 font-semibold">1000+</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-teal-500/20 my-8"></div>

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © 2024 Nenglia Fitri. All rights reserved. | The Lighthouse Journey 🗼
          </p>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-full border border-teal-400 hover:bg-teal-500/10 transition-colors text-teal-400"
            aria-label="Scroll to top"
          >
            <FiArrowUp className="w-5 h-5" />
          </button>
        </div>

        {/* Tech stack footer */}
        <div className="mt-8 pt-8 border-t border-teal-500/20">
          <p className="text-gray-500 text-xs text-center">
            Built with React • React Three Fiber • Tailwind CSS • Deployed on Vercel
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;