import {
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNextdotjs,
  SiAstro,
  SiTailwindcss,
  SiJest,
  SiVercel,
  SiVite,
  SiNetlify,
  SiGit,
  SiPrisma,
  SiNodedotjs,
  SiExpress,
  SiVitest,
  SiCypress,
  SiFigma,
} from 'react-icons/si';
import { TbSql } from 'react-icons/tb';

import type { Skill } from '@/components/Skillset.astro';

export const languages: Skill[] = [
  {
    name: 'javascript',
    icon: SiJavascript,
  },
  {
    name: 'typescript',
    icon: SiTypescript,
  },
  {
    name: 'html',
    icon: SiHtml5,
  },
  {
    name: 'css',
    icon: SiCss3,
  },
  {
    name: 'sql',
    icon: TbSql,
  },
];

export const frameworks: Skill[] = [
  {
    name: 'react',
    icon: SiReact,
  },
  {
    name: 'nextjs',
    icon: SiNextdotjs,
  },
  {
    name: 'astro',
    icon: SiAstro,
  },
  {
    name: 'tailwind',
    icon: SiTailwindcss,
  },
  {
    name: 'nodejs',
    icon: SiNodedotjs,
  },
  {
    name: 'express',
    icon: SiExpress,
  },
  {
    name: 'jest',
    icon: SiJest,
  },
  {
    name: 'vitest',
    icon: SiVitest,
  },
  {
    name: 'cypress',
    icon: SiCypress,
  },
];

export const tools: Skill[] = [
  {
    name: 'git',
    icon: SiGit,
  },
  {
    name: 'prisma',
    icon: SiPrisma,
  },
  {
    name: 'vite',
    icon: SiVite,
  },
  {
    name: 'vercel',
    icon: SiVercel,
  },

  {
    name: 'netlify',
    icon: SiNetlify,
  },
  {
    name: 'figma',
    icon: SiFigma,
  },
];
