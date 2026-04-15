'use server';

import { revalidatePath } from 'next/cache';
import { Project } from '@/lib/types';

const projects: Record<string, Project> = {};

export async function saveProject(data: {
  html: string;
  css: string;
  js: string;
  id?: string | null;
}): Promise<Project> {
  const id = data.id || crypto.randomUUID();
  
  const project: Project = {
    id,
    html: data.html,
    css: data.css,
    js: data.js,
    updatedAt: new Date(),
  };

  if (!projects[id]) {
    project.createdAt = new Date();
  }

  projects[id] = project;

  revalidatePath(`/p/${id}`);
  
  return project;
}

export async function getProject(id: string): Promise<Project | null> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return projects[id] || null;
}
