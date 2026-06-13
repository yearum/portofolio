import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiSend,
  FiAlertCircle,
  FiCheckCircle,
} from 'react-icons/fi';

const Contact = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nama tidak boleh kosong';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Nama minimal 2 karakter';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email tidak boleh kosong';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email tidak valid';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Pesan tidak boleh kosong';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Pesan minimal 10 karakter';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitMessage('');
    setMessageType('');

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitMessage('❌ Mohon lengkapi semua field dengan benar');
      setMessageType('error');
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    setTimeout(() => {
      try {
        setSubmitMessage('✅ Terima kasih! Pesan Anda telah kami terima. Kami akan menghubungi Anda segera.');
        setMessageType('success');
        setFormData({ name: '', email: '', message: '' });

        setTimeout(() => {
          setSubmitMessage('');
          setMessageType('');
        }, 5000);
      } catch (error) {
        setSubmitMessage('❌ Terjadi kesalahan. Silakan coba lagi.');
        setMessageType('error');
      } finally {
        setIsSubmitting(false);
      }
    }, 1500);
  };

  const contactInfo = [
    {
      icon: FiMail,
      label: 'Email',
      value: 'nengliafitrism@gmail.com',
      href: 'mailto:nengliafitrism@gmail.com',
    },
    {
      icon: FiInstagram,
      label: 'Instagram',
      value: '@j._oong',
      href: 'https://instagram.com/j._oong',
    },
    {
      icon: FiGithub,
      label: 'GitHub',
      value: 'yearum',
      href: 'https://github.com/yearum',
    },
  ];

  const socialLinks = [
    {
      icon: FiGithub,
      href: 'https://github.com/yearum',
      label: 'GitHub',
    },
    {
      icon: FiLinkedin,
      href: 'https://linkedin.com',
      label: 'LinkedIn',
    },
    {
      icon: FiInstagram,
      href: 'https://instagram.com/j._oong',
      label: 'Instagram',
    },
    {
      icon: FiMail,
      href: 'mailto:nengliafitrism@gmail.com',
      label: 'Email',
    },
  ];

  const isFormValid =
    formData.name.trim() &&
    formData.email.trim() &&
    formData.message.trim() &&
    !isSubmitting;

  return (
    <section id="contact" ref={ref} className="min-h-screen flex items-center py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Mari Terhubung</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-400 to-gold-light mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Hubungi saya untuk berbicara tentang proyek, kolaborasi, atau peluang baru
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div
            className={`transition-all duration-1000 transform ${
              inView
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-8">
                Informasi Kontak
              </h3>

              {contactInfo.map((contact, idx) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={idx}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-effect border border-teal-500/30 rounded-lg p-4 hover:border-teal-400 transition-all group block"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-teal-500/20 group-hover:bg-teal-500/30 transition-colors flex-shrink-0">
                        <Icon className="w-6 h-6 text-teal-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-teal-300">
                          {contact.label}
                        </p>
                        <p className="text-white group-hover:text-teal-300 transition-colors break-all">
                          {contact.value}
                        </p>
                      </div>
                    </div>
                  </a>
                );
              })}

              <div className="mt-10">
                <p className="text-sm font-semibold text-teal-300 mb-4">
                  Ikuti saya di
                </p>
                <div className="grid grid-cols-4 gap-4">
                  {socialLinks.map((social, idx) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={idx}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="p-4 glass-effect border border-teal-500/30 rounded-lg hover:border-teal-400 hover:bg-teal-500/10 transition-all flex items-center justify-center"
                      >
                        <Icon className="w-6 h-6 text-teal-400" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 transform ${
              inView
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-10'
            }`}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-effect border border-teal-500/30 rounded-xl p-8 space-y-6"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Kirim Pesan</h3>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-teal-300 mb-2"
                >
                  Nama <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 rounded-lg bg-ocean-600/20 border ${
                    errors.name ? 'border-red-500' : 'border-teal-500/30'
                  } text-white placeholder-gray-500 focus:outline-none focus:border-teal-400 transition-colors disabled:opacity-50`}
                  placeholder="Masukkan nama Anda"
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-teal-300 mb-2"
                >
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 rounded-lg bg-ocean-600/20 border ${
                    errors.email ? 'border-red-500' : 'border-teal-500/30'
                  } text-white placeholder-gray-500 focus:outline-none focus:border-teal-400 transition-colors disabled:opacity-50`}
                  placeholder="Masukkan email Anda"
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-teal-300 mb-2"
                >
                  Pesan <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  rows="5"
                  className={`w-full px-4 py-3 rounded-lg bg-ocean-600/20 border ${
                    errors.message ? 'border-red-500' : 'border-teal-500/30'
                  } text-white placeholder-gray-500 focus:outline-none focus:border-teal-400 transition-colors resize-none disabled:opacity-50`}
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={!isFormValid}
                className="w-full px-6 py-3 bg-gradient-to-r from-teal-500 to-ocean-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-teal-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FiSend className="w-5 h-5" />
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </button>

              {submitMessage && messageType === 'success' && (
                <div className="p-4 bg-teal-500/20 border border-teal-400 rounded-lg flex items-start gap-3">
                  <FiCheckCircle className="w-5 h-5 text-teal-300 flex-shrink-0 mt-0.5" />
                  <p className="text-teal-300 text-sm">{submitMessage}</p>
                </div>
              )}

              {submitMessage && messageType === 'error' && (
                <div className="p-4 bg-red-500/20 border border-red-400 rounded-lg flex items-start gap-3">
                  <FiAlertCircle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" />
                  <p className="text-red-300 text-sm">{submitMessage}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;