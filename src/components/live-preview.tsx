'use client';

interface LivePreviewProps {
  srcDoc: string;
}

export function LivePreview({ srcDoc }: LivePreviewProps) {
  return (
    <div className="flex-1 h-full bg-white">
      <iframe
        srcDoc={srcDoc}
        title="Live Preview"
        sandbox="allow-scripts"
        className="h-full w-full border-0"
        loading="lazy"
      />
    </div>
  );
}
