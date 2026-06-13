import React, { useRef, useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiLinkedin, FiMail, FiSmile } from 'react-icons/fi';

const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <section id="about" ref={ref} className="min-h-screen flex items-center py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto w-full">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Tentang Saya</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-400 to-gold-light mx-auto rounded-full"></div>
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Text content */}
          <div
            className={`transition-all duration-1000 transform ${
              inView
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-3 text-teal-300 flex items-center gap-2">
                  Hi, I'm Nenglia Fitri 
                  <FiSmile className="w-6 h-6 text-teal-400" />
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Saya adalah mahasiswa yang memiliki ketertarikan pada pengembangan aplikasi web, mobile, dan sistem berbasis data.
                </p>
              </div>

              <p className="text-gray-300 leading-relaxed">
                Saya senang membangun solusi yang dapat membantu menyelesaikan masalah nyata melalui teknologi. Dengan passion pada inovasi dan problem-solving, saya terus belajar dan mengembangkan skill untuk menciptakan dampak positif.
              </p>

              <p className="text-gray-300 leading-relaxed">
                Perjalanan saya di dunia teknologi baru dimulai, namun saya sangat antusias untuk terus belajar, berkolaborasi, dan memberikan kontribusi terbaik dalam setiap proyek.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="glass-effect p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-teal-300">6+</div>
                  <div className="text-sm text-gray-400">Proyek Selesai</div>
                </div>
                <div className="glass-effect p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-teal-300">2+</div>
                  <div className="text-sm text-gray-400">Tahun Belajar</div>
                </div>
                <div className="glass-effect p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-teal-300">15+</div>
                  <div className="text-sm text-gray-400">Tech Stack</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Visual element */}
          <div
            className={`transition-all duration-1000 transform ${
              inView
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-ocean-600/20 rounded-2xl blur-3xl"></div>

              {/* Card */}
              <div className="relative glass-effect rounded-2xl p-8 backdrop-blur-xl border border-teal-500/30">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-400 to-ocean-600 flex items-center justify-center text-2xl">
                      🗼
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">The Lighthouse</h4>
                      <p className="text-sm text-gray-400">Guiding light in tech journey</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-300 italic">
                    "Setiap masalah adalah kesempatan untuk belajar dan memberikan solusi inovatif"
                  </p>

                  {/* Social links */}
                  <div className="flex gap-4 pt-4 border-t border-teal-500/20">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg bg-ocean-600/20 hover:bg-ocean-600/40 transition-colors"
                    >
                      <FiGithub className="w-5 h-5" />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg bg-ocean-600/20 hover:bg-ocean-600/40 transition-colors"
                    >
                      <FiLinkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="mailto:nengliafitrism@gmail.com"
                      className="p-3 rounded-lg bg-ocean-600/20 hover:bg-ocean-600/40 transition-colors"
                    >
                      <FiMail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;