'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

interface CodeEditorProps {
  html: string;
  css: string;
  js: string;
  onHtmlChange: (value: string) => void;
  onCssChange: (value: string) => void;
  onJsChange: (value: string) => void;
}

export function CodeEditor({
  html,
  css,
  js,
  onHtmlChange,
  onCssChange,
  onJsChange,
}: CodeEditorProps) {
  return (
    <div className="flex flex-col h-full bg-background">
      <Tabs defaultValue="html" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="grid w-full grid-cols-3 rounded-none bg-background border-b h-12">
          <TabsTrigger value="html" className="rounded-none data-[state=active]:bg-muted/40 data-[state=active]:shadow-none data-[state=active]:text-primary font-semibold">HTML</TabsTrigger>
          <TabsTrigger value="css" className="rounded-none data-[state=active]:bg-muted/40 data-[state=active]:shadow-none data-[state=active]:text-primary font-semibold">CSS</TabsTrigger>
          <TabsTrigger value="js" className="rounded-none data-[state=active]:bg-muted/40 data-[state=active]:shadow-none data-[state=active]:text-primary font-semibold">JavaScript</TabsTrigger>
        </TabsList>
        <TabsContent value="html" className="flex-1 mt-0 overflow-auto">
          <Textarea
            value={html}
            onChange={(e) => onHtmlChange(e.target.value)}
            placeholder="<!-- HTML code here -->"
            className="h-full w-full min-h-[200px] resize-none border-0 rounded-none bg-transparent p-4 font-code text-[14px] leading-6 focus-visible:ring-0"
            aria-label="HTML Code Editor"
          />
        </TabsContent>
        <TabsContent value="css" className="flex-1 mt-0 overflow-auto">
          <Textarea
            value={css}
            onChange={(e) => onCssChange(e.target.value)}
            placeholder="/* CSS code here */"
            className="h-full w-full min-h-[200px] resize-none border-0 rounded-none bg-transparent p-4 font-code text-[14px] leading-6 focus-visible:ring-0"
            aria-label="CSS Code Editor"
          />
        </TabsContent>
        <TabsContent value="js" className="flex-1 mt-0 overflow-auto">
          <Textarea
            value={js}
            onChange={(e) => onJsChange(e.target.value)}
            placeholder="// JavaScript code here"
            className="h-full w-full min-h-[200px] resize-none border-0 rounded-none bg-transparent p-4 font-code text-[14px] leading-6 focus-visible:ring-0"
            aria-label="JavaScript Code Editor"
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
