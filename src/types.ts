export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  link?: string;
}

export interface Skill {
  name: string;
  icon: string;
  color: string;
  level?: number;
}
