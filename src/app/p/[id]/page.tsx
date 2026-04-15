import { getProject } from '@/lib/actions';
import { CanvasView } from '@/components/canvas-view';
import { notFound } from 'next/navigation';

interface ProjectPageProps {
  params: {
    id: string;
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.id);

  if (!project) {
    notFound();
  }

  return <CanvasView project={project} />;
}
