import { SearchItem } from '../types/search';
import { projects } from './projects';
import { experiences, profile } from './profile';
import { skillGroups } from './skills';

export const searchIndex: SearchItem[] = [
  {
    id: 'page-home',
    title: 'Home',
    description: 'Overview, bio, skills, experience timeline, and featured projects',
    category: 'page',
    tags: ['overview', 'about', 'bio'],
    href: '/',
  },
  {
    id: 'page-projects',
    title: 'Projects',
    description: 'Detailed view of GenAI, RAG, and NL2SQL projects',
    category: 'page',
    tags: ['work', 'github', 'builds'],
    href: '/projects',
  },
  {
    id: 'page-resume',
    title: 'Resume',
    description: 'View and download Jakka Yeshwanth Reddy’s resume PDF',
    category: 'page',
    tags: ['cv', 'pdf', 'experience'],
    href: '/resume',
  },
  ...projects.map((p) => ({
    id: `proj-${p.id}`,
    title: p.title,
    description: p.shortDesc,
    category: 'project' as const,
    tags: p.tech,
    href: p.githubUrl,
    external: true,
  })),
  ...experiences.map((e) => ({
    id: `exp-${e.id}`,
    title: `${e.role} @ ${e.company}`,
    description: `${e.period} · ${e.location}`,
    category: 'experience' as const,
    tags: [e.company, e.status === 'active' ? 'current' : 'past', 'internship'],
    href: '/#experience',
  })),
  ...skillGroups.map((g) => ({
    id: `skill-${g.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    title: g.category,
    description: g.items.join(', '),
    category: 'skill' as const,
    tags: g.items,
    href: '/#skills',
  })),
  {
    id: 'ext-github',
    title: 'GitHub Profile',
    description: profile.github,
    category: 'page',
    tags: ['code', 'repos', 'Yashreddy05'],
    href: profile.github,
    external: true,
  },
  {
    id: 'ext-linkedin',
    title: 'LinkedIn Profile',
    description: profile.linkedin,
    category: 'page',
    tags: ['social', 'connect'],
    href: profile.linkedin,
    external: true,
  },
];
