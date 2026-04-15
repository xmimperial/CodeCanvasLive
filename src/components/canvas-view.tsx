'use client';

import { useState, useEffect, useTransition } from 'react';
import { Project } from '@/lib/types';
import { saveProject } from '@/lib/actions';
import { CodeEditor } from '@/components/code-editor';
import { LivePreview } from '@/components/live-preview';
import { CanvasHeader } from '@/components/canvas-header';

const initialHtml = `<h1>Hello, CodeCanvas!</h1>
<p>Start coding to see your changes live.</p>`;

const initialCss = `body {
  font-family: sans-serif;
  padding: 1rem;
  background-color: #f0f0f0;
  color: #333;
}`;

const initialJs = `const heading = document.querySelector('h1');
heading.addEventListener('click', () => {
  alert('You clicked the heading!');
});
console.log("Welcome to CodeCanvas Live!");`;

interface CanvasViewProps {
  project?: Project | null;
}

export function CanvasView({ project }: CanvasViewProps) {
  const [projectId, setProjectId] = useState<string | null>(project?.id ?? null);
  const [html, setHtml] = useState(project?.html ?? initialHtml);
  const [css, setCss] = useState(project?.css ?? initialCss);
  const [js, setJs] = useState(project?.js ?? initialJs);
  const [srcDoc, setSrcDoc] = useState('');
  const [isSaving, startTransition] = useTransition();

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSrcDoc(`
        <html>
          <body>${html}</body>
          <style>${css}</style>
          <script>${js}</script>
        </html>
      `);
    }, 300);

    return () => clearTimeout(timeout);
  }, [html, css, js]);
  
  const handleSave = (): Promise<string | undefined> => {
    return new Promise((resolve) => {
        startTransition(async () => {
          try {
            const savedProject = await saveProject({
              id: projectId,
              html,
              css,
              js,
            });
            if (savedProject) {
              setProjectId(savedProject.id);
              resolve(savedProject.id);
            } else {
              resolve(undefined);
            }
          } catch(error) {
            console.error("Failed to save project", error);
            resolve(undefined);
          }
        });
      });
  };

  const getProjectCode = () => ({ html, css, js });

  return (
    <div className="flex h-screen w-full flex-col bg-muted/20">
      <CanvasHeader onSave={handleSave} getProjectCode={getProjectCode} isSaving={isSaving} />
      <main className="flex flex-1 flex-col md:flex-row overflow-hidden">
        <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col">
          <CodeEditor
            html={html}
            css={css}
            js={js}
            onHtmlChange={setHtml}
            onCssChange={setCss}
            onJsChange={setJs}
          />
        </div>
        <div className="w-full md:w-1/2 h-1/2 md:h-full border-t md:border-t-0 md:border-l">
          <LivePreview srcDoc={srcDoc} />
        </div>
      </main>
    </div>
  );
}
