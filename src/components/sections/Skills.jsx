import React from 'react';
import { useInView } from 'react-intersection-observer';
import {
  FiCode,
  FiDatabase,
  FiSmartphone,
  FiTool,
} from 'react-icons/fi';

const SkillCategory = ({ icon: Icon, title, skills, inView, delay }) => {
  return (
    <div
      className={`glass-effect rounded-xl p-6 border border-teal-500/30 transition-all duration-1000 transform ${
        inView
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <Icon className="w-6 h-6 text-teal-400" />
        <h4 className="text-xl font-bold text-white">{title}</h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className="px-3 py-1 bg-ocean-600/40 border border-teal-400/50 rounded-full text-sm text-teal-300 hover:bg-teal-500/20 transition-colors cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const skillCategories = [
    {
      icon: FiCode,
      title: 'Frontend',
      skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
    {
      icon: FiCode,
      title: 'Backend',
      skills: ['PHP', 'Laravel', 'Express.js'],
    },
    {
      icon: FiDatabase,
      title: 'Database',
      skills: ['MySQL', 'SQL'],
    },
    {
      icon: FiSmartphone,
      title: 'Mobile',
      skills: ['Flutter', 'Kotlin'],
    },
    {
      icon: FiTool,
      title: 'Tools & Platform',
      skills: ['Git', 'GitLab', 'Figma', 'Android Studio', 'VSC', 'Trello'],
    },
  ];

  return (
    <section id="skills" ref={ref} className="min-h-screen flex items-center py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto w-full">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Keahlian & Teknologi</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-400 to-gold-light mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Berbagai teknologi dan tools yang telah saya kuasai untuk membangun solusi digital
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <SkillCategory
              key={idx}
              {...category}
              inView={inView}
              delay={idx * 100}
            />
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 glass-effect rounded-xl p-8 border border-teal-500/30">
          <h3 className="text-xl font-bold text-teal-300 mb-4">🎯 Fokus Pengembangan</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-white mb-2">Web Development</h4>
              <p className="text-gray-400 text-sm">
                Membuat aplikasi web responsif dengan React, Laravel, dan Express.js yang user-friendly dan performan.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Mobile Development</h4>
              <p className="text-gray-400 text-sm">
                Mengembangkan aplikasi mobile dengan Flutter dan Kotlin untuk menghadirkan pengalaman pengguna terbaik.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Database Design</h4>
              <p className="text-gray-400 text-sm">
                Mendesain dan mengoptimalkan database MySQL untuk aplikasi yang scalable dan efisien.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">System Development</h4>
              <p className="text-gray-400 text-sm">
                Membangun sistem terintegrasi yang menyelesaikan masalah bisnis dengan solusi teknologi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;