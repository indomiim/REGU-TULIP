/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Briefcase, 
  Cpu, 
  Mail, 
  Github, 
  Twitter, 
  Instagram, 
  ExternalLink, 
  ChevronRight,
  Code2,
  Figma,
  Wind,
  FileCode,
  Zap,
  Server,
  Send,
  Menu,
  X,
  Settings
} from 'lucide-react';
import { usePortfolio } from './context/PortfolioContext';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin') || location.pathname === '/login';

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Team', href: '#team' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  if (isAdminPage) return null;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-display font-bold gradient-text">TIK Regu Tulip.</Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-neutral-600 hover:text-indigo-600 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Link to="/login" className="p-2 text-neutral-400 hover:text-indigo-600 transition-colors">
              <Settings size={20} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/login" className="p-2 text-neutral-400 hover:text-indigo-600 transition-colors">
              <Settings size={20} />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-neutral-600 hover:text-indigo-600 hover:bg-neutral-100 transition-all"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-neutral-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-neutral-600 hover:text-indigo-600 hover:bg-neutral-50"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="content-card p-12 md:p-20"
        >
          <h1 className="text-5xl md:text-7xl font-display font-black text-neutral-900 mb-6 tracking-tight">
            We Build <span className="gradient-text">Digital Magic</span> Together.
          </h1>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            A multidisciplinary team of creators, developers, and strategists dedicated to crafting exceptional digital experiences that inspire.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#portfolio"
              className="px-8 py-4 bg-indigo-600 text-white rounded-full font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center group"
            >
              Lihat Portofolio
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white text-neutral-900 border border-neutral-200 rounded-full font-bold text-lg hover:bg-neutral-50 transition-all"
            >
              Hubungi Kami
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="content-card p-8 md:p-16 grid lg:grid-cols-2 gap-16 items-center"
        >
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 font-bold text-sm mb-6">
              <Users size={16} className="mr-2" />
              Tentang Kami
            </div>
            <h2 className="text-4xl font-display font-bold text-neutral-900 mb-6">
              Lebih dari Sekadar Tim, Kami adalah Kolektif Kreatif.
            </h2>
            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
              Didirikan dengan visi untuk menjembatani kesenjangan antara desain estetika dan fungsionalitas teknis. Kami percaya bahwa setiap proyek adalah peluang untuk berinovasi dan memberikan dampak positif.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900 mb-2">Visi Kami</h3>
                <p className="text-sm text-neutral-600">Menjadi standar global dalam inovasi digital kreatif yang inklusif.</p>
              </div>
              <div className="p-6 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900 mb-2">Misi Kami</h3>
                <p className="text-sm text-neutral-600">Memberdayakan brand melalui solusi teknologi yang cerdas dan desain yang memukau.</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                alt="Team working" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 p-8 glass-card rounded-2xl hidden sm:block">
              <div className="text-4xl font-black text-indigo-600">10+</div>
              <div className="text-sm font-bold text-neutral-600">Proyek Selesai</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Team = () => {
  const { teamMembers } = usePortfolio();
  return (
    <section id="team" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="content-card p-8 md:p-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-neutral-900 mb-4">Anggota Tim</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">Kenali orang-orang di balik layar yang membuat segalanya menjadi mungkin.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-3xl p-6 border border-neutral-100 hover:border-indigo-200 transition-all hover:shadow-xl hover:shadow-indigo-100/50">
                  <div className="aspect-square rounded-2xl overflow-hidden mb-6">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-1">{member.name}</h3>
                  <p className="text-indigo-600 font-semibold text-sm mb-3">{member.role}</p>
                  <p className="text-sm text-neutral-500 leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const { projects } = usePortfolio();
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(projects.map(p => p.category))];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="content-card p-8 md:p-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-display font-bold text-neutral-900 mb-4">Karya Kami</h2>
              <p className="text-neutral-600">Eksplorasi proyek-proyek terbaru yang telah kami kerjakan.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                    filter === cat 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative bg-neutral-50 rounded-3xl overflow-hidden border border-neutral-100"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2">{project.category}</div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-2">{project.title}</h3>
                    <p className="text-sm text-neutral-600 mb-4">{project.description}</p>
                    <a href={project.link || '#'} className="inline-flex items-center text-sm font-bold text-neutral-900 hover:text-indigo-600 transition-colors">
                      Lihat Detail <ExternalLink size={14} className="ml-1" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const { skills } = usePortfolio();
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 size={24} />;
      case 'Figma': return <Figma size={24} />;
      case 'Wind': return <Wind size={24} />;
      case 'FileCode': return <FileCode size={24} />;
      case 'Zap': return <Zap size={24} />;
      case 'Server': return <Server size={24} />;
      default: return <Code2 size={24} />;
    }
  };

  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="content-card p-8 md:p-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-neutral-900 mb-4">Keahlian & Teknologi</h2>
            <p className="text-neutral-600">Kami menggunakan alat terbaik untuk memberikan hasil terbaik.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-sm ${skill.color}`}>
                  {getIcon(skill.icon || 'Code2')}
                </div>
                <span className="font-bold text-neutral-700">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white/10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-600 rounded-[3rem] p-8 md:p-16 text-white overflow-hidden relative">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-400/20 rounded-full -ml-32 -mb-32 blur-3xl" />

          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-4xl font-display font-bold mb-6">Mari Berkolaborasi!</h2>
              <p className="text-indigo-100 mb-10 text-lg">Punya ide menarik? Kami siap membantu mewujudkannya. Hubungi kami melalui formulir atau media sosial.</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-indigo-200">Email Kami</div>
                    <div className="font-bold">hello@tikregutulip.com</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Twitter size={20} />
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Github size={20} />
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            </div>

            <form className="bg-white p-8 rounded-3xl text-neutral-900 shadow-2xl">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-neutral-700 mb-2">Nama Lengkap</label>
                  <input 
                    type="text" 
                    placeholder="Masukkan nama Anda"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-neutral-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    placeholder="nama@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-neutral-700 mb-2">Pesan</label>
                  <textarea 
                    rows={4}
                    placeholder="Ceritakan proyek Anda..."
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
                  ></textarea>
                </div>
                <button 
                  type="button"
                  className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                >
                  Kirim Pesan <Send size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-neutral-50/50 backdrop-blur-sm border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xl font-display font-bold gradient-text mb-4 block">TIK Regu Tulip.</span>
        <p className="text-neutral-500 text-sm">© 2026 TIK Regu Tulip Team. Dibuat dengan ✨ dan ☕.</p>
      </div>
    </footer>
  );
};

const Home = () => {
  const { loading } = usePortfolio();

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center relative">
        <div className="playful-pattern" />
        <div className="illustration-overlay" />
        <div className="text-center relative z-10">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-500 font-bold">Menyiapkan Pengalaman Kreatif Anda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <div className="playful-pattern" />
      <div className="illustration-overlay" />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Team />
        <Portfolio />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}
