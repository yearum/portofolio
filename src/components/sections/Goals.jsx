import React from 'react';
import { useInView } from 'react-intersection-observer';
import { FiTarget, FiTrendingUp, FiAward, FiGlobe } from 'react-icons/fi';

const GoalItem = ({ icon: Icon, title, description, inView, delay }) => {
  return (
    <div
      className={`glass-effect rounded-xl p-6 border border-teal-500/30 transition-all duration-1000 transform ${
        inView
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-teal-500/20 border border-teal-400">
          <Icon className="w-6 h-6 text-teal-400" />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
          <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
};

const Goals = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const goals = [
    {
      icon: FiTarget,
      title: 'Menjadi Software Developer Profesional',
      description:
        'Memiliki tujuan untuk menjadi seorang Software Developer yang mampu menciptakan solusi digital yang bermanfaat, inovatif, dan berdampak bagi masyarakat.',
    },
    {
      icon: FiTrendingUp,
      title: 'Pembelajaran Berkelanjutan',
      description:
        'Melalui pembelajaran yang berkelanjutan serta pengalaman dalam mengembangkan berbagai proyek, terus meningkatkan kemampuan di bidang pengembangan.',
    },
    {
      icon: FiGlobe,
      title: 'Full-Stack Mastery',
      description:
        'Menguasai pengembangan web, mobile, basis data, dan sistem pendukung keputusan untuk memberikan solusi end-to-end.',
    },
    {
      icon: FiAward,
      title: 'Impact & Innovation',
      description:
        'Menciptakan solusi inovatif yang berdampak positif bagi masyarakat dan industri teknologi di Indonesia dan global.',
    },
  ];

  return (
    <section id="goals" ref={ref} className="min-h-screen flex items-center py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto w-full">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Visi & Tujuan</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-400 to-gold-light mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Perjalanan menuju kesuksesan dalam dunia teknologi dan pengembangan digital
          </p>
        </div>

        {/* Goals grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {goals.map((goal, idx) => (
            <GoalItem
              key={idx}
              {...goal}
              inView={inView}
              delay={idx * 100}
            />
          ))}
        </div>

        {/* Main vision card */}
        <div className="relative overflow-hidden rounded-2xl">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 via-ocean-600/10 to-gold-light/10 blur-2xl"></div>

          {/* Content */}
          <div className="relative glass-effect border border-teal-500/50 rounded-2xl p-8 md:p-12">
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-teal-400 to-ocean-600 flex items-center justify-center text-3xl flex-shrink-0">
                  🎯
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 gradient-text">
                  Visi Besar Saya
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  Perjalanan saya di dunia teknologi masih terus berkembang. Saya memiliki visi untuk menjadi Software Developer yang tidak hanya menguasai berbagai teknologi, tetapi juga mampu memberikan solusi yang benar-benar bermanfaat bagi masyarakat.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Melalui pembelajaran berkelanjutan, kolaborasi yang solid, dan dedikasi terhadap keunggulan, saya yakin dapat menciptakan dampak positif dalam dunia teknologi dan membantu membangun masa depan yang lebih baik.
                </p>

                {/* Roadmap */}
                <div className="mt-8 space-y-4">
                  <h4 className="font-bold text-teal-300 mb-4">📍 Roadmap Pengembangan</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-ocean-600/20 border border-teal-400/30 rounded-lg p-4">
                      <p className="text-sm font-semibold text-teal-300 mb-2">Jangka Pendek</p>
                      <p className="text-xs text-gray-400">
                        Meningkatkan skill web & mobile development
                      </p>
                    </div>
                    <div className="bg-ocean-600/20 border border-teal-400/30 rounded-lg p-4">
                      <p className="text-sm font-semibold text-teal-300 mb-2">Jangka Menengah</p>
                      <p className="text-xs text-gray-400">
                        Menjadi expert dalam full-stack development
                      </p>
                    </div>
                    <div className="bg-ocean-600/20 border border-teal-400/30 rounded-lg p-4">
                      <p className="text-sm font-semibold text-teal-300 mb-2">Jangka Panjang</p>
                      <p className="text-xs text-gray-400">
                        Menciptakan produk yang berdampak global
                      </p>
                    </div>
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

export default Goals;