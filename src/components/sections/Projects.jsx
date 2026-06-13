import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiChevronRight } from 'react-icons/fi';

const ProjectCard = ({ project, inView, delay }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`glass-effect rounded-xl border border-teal-500/30 overflow-hidden transition-all duration-1000 transform card-hover ${
        inView
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header gradient */}
      <div className="h-2 bg-gradient-to-r from-teal-400 to-gold-light"></div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>

        {/* Problem & Solution */}
        <div className="mb-4 space-y-3">
          {project.problem && (
            <div>
              <p className="text-xs font-semibold text-teal-300 mb-1">Masalah:</p>
              <p className="text-sm text-gray-400">{project.problem}</p>
            </div>
          )}

          {project.solution && (
            <div>
              <p className="text-xs font-semibold text-teal-300 mb-1">Solusi:</p>
              <p className="text-sm text-gray-400">{project.solution}</p>
            </div>
          )}

          {project.features && (
            <div>
              <p className="text-xs font-semibold text-teal-300 mb-1">Fitur:</p>
              <ul className="text-sm text-gray-400 space-y-1">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <FiChevronRight className="w-3 h-3 text-teal-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-teal-500/20">
          {project.tech.map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-ocean-600/40 border border-teal-400/50 rounded text-xs text-teal-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const projects = [
    {
      title: 'Daurasa',
      problem: 'Limbah makanan yang terbuang tanpa manfaat',
      solution: 'Aplikasi redistribusi makanan layak konsumsi untuk mengurangi pemborosan',
      tech: ['Flutter', 'Firebase', 'Express', 'MongoDB'],
    },
    {
      title: 'Sistem Analisis Neraca Keuangan Nasabah',
      problem: 'Sulit menilai kelayakan pinjaman secara manual',
      solution: 'Analisis aset dan utang secara otomatis dengan algoritma cerdas',
      tech: ['Python', 'MySQL'],
    },
    {
      title: 'Sistem Koperasi Digital',
      solution: 'Platform digital untuk manajemen koperasi lengkap',
      features: ['Pinjaman', 'Simulasi Angsuran', 'Analisis Limit'],
      tech: ['PHP', 'MySQL'],
    },
    {
      title: 'Laravel E-Commerce',
      solution: 'Platform e-commerce dengan sistem role dan checkout lengkap',
      features: ['Login & Authentication', 'Role Admin/User', 'Keranjang Belanja', 'Checkout'],
      tech: ['Laravel', 'MySQL', 'Bootstrap'],
    },
  ];

  return (
    <section id="projects" ref={ref} className="min-h-screen flex items-center py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto w-full">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Proyek & Pengalaman</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-400 to-gold-light mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Proyek-proyek nyata yang telah dikembangkan untuk menyelesaikan masalah bisnis dan sosial
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {projects.map((project, idx) => (
            <ProjectCard
              key={idx}
              project={project}
              inView={inView}
              delay={idx * 100}
            />
          ))}
        </div>

        {/* Project highlights */}
        <div className="glass-effect rounded-xl p-8 border border-teal-500/30">
          <h3 className="text-xl font-bold text-teal-300 mb-4">💡 Highlight Proyek</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-400 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-teal-300 font-bold">1</span>
              </div>
              <div>
                <h4 className="font-semibold text-white">Multi-Platform Accessibility</h4>
                <p className="text-sm text-gray-400">
                  Proyek dikembangkan dengan mempertimbangkan aksesibilitas di berbagai platform
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-400 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-teal-300 font-bold">2</span>
              </div>
              <div>
                <h4 className="font-semibold text-white">Problem-Solving Focus</h4>
                <p className="text-sm text-gray-400">
                  Setiap proyek dirancang untuk menyelesaikan masalah nyata di masyarakat
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-400 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-teal-300 font-bold">3</span>
              </div>
              <div>
                <h4 className="font-semibold text-white">Full-Stack Development</h4>
                <p className="text-sm text-gray-400">
                  Pengalaman dari frontend hingga backend dan database design
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;