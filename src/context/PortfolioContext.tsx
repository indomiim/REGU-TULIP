import React, { createContext, useContext, useState, useEffect } from 'react';
import { TeamMember, Project, Skill } from '../types';
import { TEAM_MEMBERS, PROJECTS, SKILLS } from '../constants';
import { supabase } from '../lib/supabase';

interface PortfolioContextType {
  teamMembers: TeamMember[];
  projects: Project[];
  skills: Skill[];
  loading: boolean;
  addTeamMember: (member: TeamMember) => Promise<void>;
  updateTeamMember: (member: TeamMember) => Promise<void>;
  deleteTeamMember: (id: string) => Promise<void>;
  addProject: (project: Project) => Promise<void>;
  updateProject: (project: Project) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  addSkill: (skill: Skill) => Promise<void>;
  updateSkill: (oldName: string, skill: Skill) => Promise<void>;
  deleteSkill: (name: string) => Promise<void>;
  seedDatabase: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch Team Members
      const { data: membersData, error: membersError } = await supabase.from('team_members').select('*');
      if (membersError) throw membersError;
      
      // Fetch Projects
      const { data: projectsData, error: projectsError } = await supabase.from('projects').select('*');
      if (projectsError) throw projectsError;
      
      // Fetch Skills
      const { data: skillsData, error: skillsError } = await supabase.from('skills').select('*');
      if (skillsError) throw skillsError;

      // If database is empty, we'll use the constants as fallback in state
      setTeamMembers(membersData && membersData.length > 0 ? membersData : TEAM_MEMBERS);
      setProjects(projectsData && projectsData.length > 0 ? projectsData : PROJECTS);
      setSkills(skillsData && skillsData.length > 0 ? skillsData : SKILLS);

    } catch (error) {
      console.error('Error fetching data from Supabase:', error);
      // Fallback to constants on error
      setTeamMembers(TEAM_MEMBERS);
      setProjects(PROJECTS);
      setSkills(SKILLS);
    } finally {
      setLoading(false);
    }
  };

  const seedDatabase = async () => {
    try {
      setLoading(true);
      
      // Attempt to create storage bucket if it doesn't exist
      try {
        const { data: buckets } = await supabase.storage.listBuckets();
        const hasImagesBucket = buckets?.some(b => b.name === 'images');
        
        if (!hasImagesBucket) {
          await supabase.storage.createBucket('images', {
            public: true,
            fileSizeLimit: 2097152, // 2MB
          });
          console.log('Bucket "images" created successfully');
        }
      } catch (bucketError) {
        console.warn('Auto-bucket creation failed (likely permissions):', bucketError);
      }
      
      // Seed Team Members
      const { error: tError } = await supabase.from('team_members').upsert(TEAM_MEMBERS);
      if (tError) throw tError;

      // Seed Projects
      const { error: pError } = await supabase.from('projects').upsert(PROJECTS);
      if (pError) throw pError;

      // Seed Skills
      const { error: sError } = await supabase.from('skills').upsert(SKILLS);
      if (sError) throw sError;

      await fetchData();
      alert('Database berhasil diisi dengan data awal!');
    } catch (error) {
      console.error('Error seeding database:', error);
      alert('Gagal mengisi database. Pastikan tabel sudah dibuat di Supabase.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addTeamMember = async (member: TeamMember) => {
    const { error } = await supabase.from('team_members').insert([member]);
    if (error) console.error('Error adding team member:', error);
    else setTeamMembers([...teamMembers, member]);
  };

  const updateTeamMember = async (member: TeamMember) => {
    const { error } = await supabase.from('team_members').update(member).eq('id', member.id);
    if (error) console.error('Error updating team member:', error);
    else setTeamMembers(teamMembers.map(m => m.id === member.id ? member : m));
  };

  const deleteTeamMember = async (id: string) => {
    const { error } = await supabase.from('team_members').delete().eq('id', id);
    if (error) console.error('Error deleting team member:', error);
    else setTeamMembers(teamMembers.filter(m => m.id !== id));
  };

  const addProject = async (project: Project) => {
    const { error } = await supabase.from('projects').insert([project]);
    if (error) console.error('Error adding project:', error);
    else setProjects([...projects, project]);
  };

  const updateProject = async (project: Project) => {
    const { error } = await supabase.from('projects').update(project).eq('id', project.id);
    if (error) console.error('Error updating project:', error);
    else setProjects(projects.map(p => p.id === project.id ? project : p));
  };

  const deleteProject = async (id: string) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) console.error('Error deleting project:', error);
    else setProjects(projects.filter(p => p.id !== id));
  };

  const addSkill = async (skill: Skill) => {
    const { error } = await supabase.from('skills').insert([skill]);
    if (error) console.error('Error adding skill:', error);
    else setSkills([...skills, skill]);
  };

  const updateSkill = async (oldName: string, skill: Skill) => {
    const { error } = await supabase.from('skills').update(skill).eq('name', oldName);
    if (error) console.error('Error updating skill:', error);
    else setSkills(skills.map(s => s.name === oldName ? skill : s));
  };

  const deleteSkill = async (name: string) => {
    const { error } = await supabase.from('skills').delete().eq('name', name);
    if (error) console.error('Error deleting skill:', error);
    else setSkills(skills.filter(s => s.name !== name));
  };

  return (
    <PortfolioContext.Provider value={{
      teamMembers, projects, skills, loading,
      addTeamMember, updateTeamMember, deleteTeamMember,
      addProject, updateProject, deleteProject,
      addSkill, updateSkill, deleteSkill,
      seedDatabase
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error('usePortfolio must be used within a PortfolioProvider');
  return context;
};
