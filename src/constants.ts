import { TeamMember, Project, Skill } from './types';

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    role: 'Creative Director',
    bio: 'Visionary leader with a passion for minimalist design and bold colors.',
    image: 'https://picsum.photos/seed/alex/400/400',
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Lead Developer',
    bio: 'Full-stack wizard who turns complex ideas into seamless digital experiences.',
    image: 'https://picsum.photos/seed/sarah/400/400',
  },
  {
    id: '3',
    name: 'Jordan Smith',
    role: 'UI/UX Designer',
    bio: 'Crafting intuitive interfaces that prioritize user needs and accessibility.',
    image: 'https://picsum.photos/seed/jordan/400/400',
  },
  {
    id: '4',
    name: 'Mia Wong',
    role: 'Content Strategist',
    bio: 'Storyteller focused on building brand narratives that resonate with audiences.',
    image: 'https://picsum.photos/seed/mia/400/400',
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    description: 'A vibrant branding project for a futuristic tech startup.',
    image: 'https://picsum.photos/seed/neon/600/400',
    category: 'Branding',
  },
  {
    id: '2',
    title: 'EcoFlow App',
    description: 'Sustainable lifestyle tracking app with a clean, organic interface.',
    image: 'https://picsum.photos/seed/eco/600/400',
    category: 'UI/UX',
  },
  {
    id: '3',
    title: 'Urban Pulse',
    description: 'Interactive map and guide for city explorers and local events.',
    image: 'https://picsum.photos/seed/urban/600/400',
    category: 'Web Development',
  },
  {
    id: '4',
    title: 'Lumina Magazine',
    description: 'Digital editorial design focused on photography and art.',
    image: 'https://picsum.photos/seed/lumina/600/400',
    category: 'Editorial',
  },
  {
    id: '5',
    title: 'Zenith Identity',
    description: 'Minimalist logo and visual identity for a luxury watch brand.',
    image: 'https://picsum.photos/seed/zenith/600/400',
    category: 'Branding',
  },
  {
    id: '6',
    title: 'Velocity Dashboard',
    description: 'High-performance analytics dashboard for data-driven teams.',
    image: 'https://picsum.photos/seed/velocity/600/400',
    category: 'Web Development',
  },
];

export const SKILLS: Skill[] = [
  { name: 'React', icon: 'Code2', color: 'bg-blue-100 text-blue-600' },
  { name: 'Figma', icon: 'Figma', color: 'bg-purple-100 text-purple-600' },
  { name: 'Tailwind', icon: 'Wind', color: 'bg-cyan-100 text-cyan-600' },
  { name: 'TypeScript', icon: 'FileCode', color: 'bg-blue-200 text-blue-700' },
  { name: 'Motion', icon: 'Zap', color: 'bg-yellow-100 text-yellow-600' },
  { name: 'Node.js', icon: 'Server', color: 'bg-green-100 text-green-600' },
];
