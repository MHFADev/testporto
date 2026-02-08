import { ReactNode } from 'react';

export interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export interface ProjectType {
  title: string;
  category: string;
  description: string;
  tags: string[];
}

export interface SkillType {
  name: string;
  icon: ReactNode;
  color: string;
  bg: string;
}