'use client';

import {
  Download,
  Save,
  Share2,
  Code,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface CanvasHeaderProps {
  onSave: () => Promise<string | undefined>;
  getProjectCode: () => { html: string; css: string; js: string };
  isSaving: boolean;
}

export function CanvasHeader({ onSave, getProjectCode, isSaving }: CanvasHeaderProps) {
  const { toast } = useToast();
  
  const handleSave = async () => {
    const projectId = await onSave();
    if (projectId) {
      toast({
        title: 'Project Saved!',
        description: 'Your project has been saved successfully.',
      });
      window.history.pushState({}, '', `/p/${projectId}`);
    } else {
        toast({
            title: 'Error',
            description: 'Could not save the project.',
            variant: 'destructive'
        });
    }
  };

  const handleShare = () => {
    if (window.location.pathname.startsWith('/p/')) {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: 'URL Copied!',
        description: 'Project URL has been copied to your clipboard.',
      });
    } else {
      toast({
        title: 'Save Project First',
        description: 'Please save your project to get a shareable URL.',
      });
    }
  };

  const handleDownload = () => {
    const { html, css, js } = getProjectCode();
    const content = `
      <html>
        <head>
          <style>${css}</style>
        </head>
        <body>
          ${html}
          <script>${js}</script>
        </body>
      </html>
    `.trim();
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
        title: 'Downloaded',
        description: 'Your project has been downloaded as index.html.',
    });
  };

  return (
    <header className="flex h-16 items-center justify-between border-b bg-background/95 backdrop-blur-sm px-4 md:px-6 z-10 shrink-0">
      <div className="flex items-center gap-3">
        <Code className="h-7 w-7 text-primary" />
        <h1 className="text-xl font-bold tracking-tight font-headline">CodeCanvas Live</h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handleDownload}>
          <Download className="mr-2 h-4 w-4" />
          Download
        </Button>
        <Button variant="outline" size="sm" onClick={handleShare}>
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
        <Button size="sm" onClick={handleSave} disabled={isSaving}>
          <Save className="mr-2 h-4 w-4" />
          {isSaving ? 'Saving...' : 'Save'}
        </Button>
      </div>
    </header>
  );
}
