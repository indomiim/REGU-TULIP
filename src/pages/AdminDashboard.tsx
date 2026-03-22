import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Trash2, Edit2, Save, X, LogOut, 
  Users, Briefcase, Award, ChevronRight, 
  Image as ImageIcon, Link as LinkIcon, 
  Type, Info, Star, Upload
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { TeamMember, Project, Skill } from '../types';
import ImageUpload from '../components/ImageUpload';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { 
    teamMembers, projects, skills, loading,
    addTeamMember, updateTeamMember, deleteTeamMember,
    addProject, updateProject, deleteProject,
    addSkill, updateSkill, deleteSkill,
    seedDatabase
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<'projects' | 'team' | 'skills' | 'database'>('projects');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [projectForm, setProjectForm] = useState<Partial<Project>>({});
  const [teamForm, setTeamForm] = useState<Partial<TeamMember>>({});
  const [skillForm, setSkillForm] = useState<Partial<Skill>>({});

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAdminAuthenticated');
    if (isAuthenticated !== 'true') {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuthenticated');
    navigate('/login');
  };

  const resetForms = () => {
    setProjectForm({});
    setTeamForm({});
    setSkillForm({});
    setEditingId(null);
    setIsAdding(false);
    setIsSubmitting(false);
  };

  // CRUD Handlers for Projects
  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (isAdding) {
        const newProject = { ...projectForm, id: Date.now().toString() } as Project;
        await addProject(newProject);
      } else if (editingId) {
        await updateProject({ ...projectForm, id: editingId } as Project);
      }
      resetForms();
    } catch (error) {
      console.error('Error submitting project:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEditProject = (project: Project) => {
    setProjectForm(project);
    setEditingId(project.id);
    setIsAdding(false);
  };

  // CRUD Handlers for Team
  const handleTeamSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (isAdding) {
        const newMember = { ...teamForm, id: Date.now().toString() } as TeamMember;
        await addTeamMember(newMember);
      } else if (editingId) {
        await updateTeamMember({ ...teamForm, id: editingId } as TeamMember);
      }
      resetForms();
    } catch (error) {
      console.error('Error submitting team member:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEditTeam = (member: TeamMember) => {
    setTeamForm(member);
    setEditingId(member.id);
    setIsAdding(false);
  };

  // CRUD Handlers for Skills
  const handleSkillSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (isAdding) {
        await addSkill(skillForm as Skill);
      } else if (editingId) {
        await updateSkill(editingId, skillForm as Skill);
      }
      resetForms();
    } catch (error) {
      console.error('Error submitting skill:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEditSkill = (skill: Skill) => {
    setSkillForm(skill);
    setEditingId(skill.name);
    setIsAdding(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-500 font-bold">Memuat data dari Supabase...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 relative overflow-hidden">
      <div className="playful-pattern" />
      <div className="illustration-overlay" />

      {/* Sidebar / Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">A</div>
            <h1 className="text-xl font-display font-bold text-neutral-900 hidden md:block">Admin Dashboard</h1>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={() => navigate('/')}
              className="px-4 py-2 text-neutral-500 hover:text-indigo-600 font-bold text-sm transition-all flex items-center gap-2"
            >
              <ChevronRight className="rotate-180" size={18} /> <span className="hidden sm:inline">Back to Site</span>
            </button>
            <div className="w-px h-6 bg-neutral-200 mx-2" />
            <button 
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'projects' ? 'bg-indigo-600 text-white' : 'text-neutral-500 hover:bg-neutral-100'}`}
            >
              <Briefcase size={18} /> <span className="hidden sm:inline">Projects</span>
            </button>
            <button 
              onClick={() => setActiveTab('team')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'team' ? 'bg-indigo-600 text-white' : 'text-neutral-500 hover:bg-neutral-100'}`}
            >
              <Users size={18} /> <span className="hidden sm:inline">Team</span>
            </button>
            <button 
              onClick={() => setActiveTab('skills')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'skills' ? 'bg-indigo-600 text-white' : 'text-neutral-500 hover:bg-neutral-100'}`}
            >
              <Award size={18} /> <span className="hidden sm:inline">Skills</span>
            </button>
            <button 
              onClick={() => setActiveTab('database')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'database' ? 'bg-indigo-600 text-white' : 'text-neutral-500 hover:bg-neutral-100'}`}
            >
              <Save size={18} /> <span className="hidden sm:inline">Database</span>
            </button>
            <div className="w-px h-6 bg-neutral-200 mx-2" />
            <button 
              onClick={handleLogout}
              className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-all"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-4 max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
          <div>
            <h2 className="text-4xl font-display font-bold text-neutral-900 capitalize">Kelola {activeTab}</h2>
            <p className="text-neutral-500">Tambahkan, ubah, atau hapus konten {activeTab} Anda.</p>
          </div>
          {activeTab !== 'database' && (
            <button 
              onClick={() => { resetForms(); setIsAdding(true); }}
              className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
            >
              <Plus size={20} /> Tambah {activeTab === 'projects' ? 'Project' : activeTab === 'team' ? 'Anggota' : 'Skill'}
            </button>
          )}
        </div>

        {/* Form Modal / Overlay */}
        <AnimatePresence>
          {(isAdding || editingId) && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={resetForms}
                className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-white rounded-[2.5rem] p-8 md:p-10 w-full max-w-2xl relative z-10 shadow-2xl overflow-y-auto max-h-[90vh]"
              >
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-display font-bold text-neutral-900">
                    {isAdding ? 'Tambah' : 'Ubah'} {activeTab === 'projects' ? 'Project' : activeTab === 'team' ? 'Anggota' : 'Skill'}
                  </h3>
                  <button onClick={resetForms} className="p-2 hover:bg-neutral-100 rounded-full transition-all">
                    <X size={24} />
                  </button>
                </div>

                {/* Dynamic Form based on activeTab */}
                <form onSubmit={
                  activeTab === 'projects' ? handleProjectSubmit : 
                  activeTab === 'team' ? handleTeamSubmit : 
                  handleSkillSubmit
                } className="space-y-6">
                  
                  {activeTab === 'projects' && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><Type size={16}/> Judul Project</label>
                          <input 
                            type="text" required value={projectForm.title || ''}
                            onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <ImageUpload 
                            label="Upload Gambar Project"
                            currentImageUrl={projectForm.image}
                            onUploadSuccess={(url) => setProjectForm({...projectForm, image: url})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><ImageIcon size={16}/> Atau Gunakan URL Gambar</label>
                          <input 
                            type="text" value={projectForm.image || ''}
                            onChange={(e) => setProjectForm({...projectForm, image: e.target.value})}
                            placeholder="https://..."
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><Info size={16}/> Kategori</label>
                          <input 
                            type="text" required value={projectForm.category || ''}
                            onChange={(e) => setProjectForm({...projectForm, category: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><LinkIcon size={16}/> Link Project</label>
                          <input 
                            type="text" value={projectForm.link || ''}
                            onChange={(e) => setProjectForm({...projectForm, link: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><Info size={16}/> Deskripsi</label>
                        <textarea 
                          required value={projectForm.description || ''}
                          onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none h-32 resize-none"
                        />
                      </div>
                    </>
                  )}

                  {activeTab === 'team' && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><Type size={16}/> Nama Lengkap</label>
                          <input 
                            type="text" required value={teamForm.name || ''}
                            onChange={(e) => setTeamForm({...teamForm, name: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><Award size={16}/> Peran / Role</label>
                          <input 
                            type="text" required value={teamForm.role || ''}
                            onChange={(e) => setTeamForm({...teamForm, role: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <ImageUpload 
                            label="Upload Foto Anggota"
                            currentImageUrl={teamForm.image}
                            onUploadSuccess={(url) => setTeamForm({...teamForm, image: url})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><ImageIcon size={16}/> Atau Gunakan URL Foto</label>
                          <input 
                            type="text" value={teamForm.image || ''}
                            onChange={(e) => setTeamForm({...teamForm, image: e.target.value})}
                            placeholder="https://..."
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><Info size={16}/> Bio Singkat</label>
                        <textarea 
                          required value={teamForm.bio || ''}
                          onChange={(e) => setTeamForm({...teamForm, bio: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none h-32 resize-none"
                        />
                      </div>
                    </>
                  )}

                  {activeTab === 'skills' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><Type size={16}/> Nama Skill</label>
                        <input 
                          type="text" required value={skillForm.name || ''}
                          onChange={(e) => setSkillForm({...skillForm, name: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><Star size={16}/> Level (0-100)</label>
                        <input 
                          type="number" required min="0" max="100" value={skillForm.level || 0}
                          onChange={(e) => setSkillForm({...skillForm, level: parseInt(e.target.value)})}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-neutral-700 flex items-center gap-2"><Info size={16}/> Warna (Hex/Tailwind)</label>
                        <input 
                          type="text" required value={skillForm.color || ''}
                          onChange={(e) => setSkillForm({...skillForm, color: e.target.value})}
                          placeholder="bg-blue-500"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <Save size={20} />
                    )}
                    {isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* List View */}
        <div className="grid grid-cols-1 gap-6">
          {activeTab === 'projects' && projects.map(project => (
            <motion.div 
              layout
              key={project.id}
              className="content-card p-6 flex flex-col md:flex-row items-center gap-6 group"
            >
              <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden bg-neutral-100">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{project.category}</span>
                <h4 className="text-xl font-display font-bold text-neutral-900 mb-1">{project.title}</h4>
                <p className="text-neutral-500 text-sm line-clamp-2">{project.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => startEditProject(project)}
                  className="p-3 bg-neutral-100 text-neutral-600 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => deleteProject(project.id)}
                  className="p-3 bg-neutral-100 text-neutral-600 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}

          {activeTab === 'team' && teamMembers.map(member => (
            <motion.div 
              layout
              key={member.id}
              className="content-card p-6 flex flex-col md:flex-row items-center gap-6 group"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden bg-neutral-100 border-4 border-white shadow-lg">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-xl font-display font-bold text-neutral-900 mb-1">{member.name}</h4>
                <p className="text-indigo-600 text-sm font-bold mb-2">{member.role}</p>
                <p className="text-neutral-500 text-sm line-clamp-2">{member.bio}</p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => startEditTeam(member)}
                  className="p-3 bg-neutral-100 text-neutral-600 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => deleteTeamMember(member.id)}
                  className="p-3 bg-neutral-100 text-neutral-600 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}

          {activeTab === 'skills' && skills.map(skill => (
            <motion.div 
              layout
              key={skill.name}
              className="content-card p-6 flex items-center justify-between gap-6 group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${skill.color} flex items-center justify-center text-white`}>
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold text-neutral-900">{skill.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-32 h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <div className={`h-full ${skill.color}`} style={{ width: `${skill.level}%` }} />
                    </div>
                    <span className="text-xs font-bold text-neutral-500">{skill.level}%</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => startEditSkill(skill)}
                  className="p-3 bg-neutral-100 text-neutral-600 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => deleteSkill(skill.name)}
                  className="p-3 bg-neutral-100 text-neutral-600 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
          {activeTab === 'database' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="content-card p-8 md:p-12 text-center max-w-2xl mx-auto"
            >
              <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Save size={40} />
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-4">Manajemen Database Supabase</h3>
              <p className="text-neutral-500 mb-8">
                Gunakan fitur ini untuk mengisi database Anda dengan data awal jika tabel masih kosong. 
                Pastikan Anda sudah menjalankan query SQL di dashboard Supabase sebelum menekan tombol di bawah.
              </p>
              
              <div className="space-y-4">
                <button 
                  onClick={seedDatabase}
                  className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-lg shadow-indigo-100"
                >
                  <Plus size={20} /> Isi Database dengan Data Awal
                </button>
                
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-700 text-sm text-left flex gap-3">
                  <Info className="shrink-0" size={20} />
                  <p>
                    <strong>Peringatan:</strong> Fitur ini akan menggunakan fungsi <code>upsert</code>. 
                    Data yang sudah ada dengan ID yang sama akan diperbarui.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
