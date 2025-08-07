import React, { useRef, useEffect } from 'react';
import { ExternalLink, Maximize2, RefreshCw } from 'lucide-react';

interface PreviewProps {
  content: string;
}

export const Preview: React.FC<PreviewProps> = ({ content }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (iframeRef.current && content) {
      const iframe = iframeRef.current;
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      
      if (doc) {
        doc.open();
        doc.write(content);
        doc.close();
      }
    }
  }, [content]);

  const handleRefresh = () => {
    if (iframeRef.current) {
      const iframe = iframeRef.current;
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      
      if (doc && content) {
        doc.open();
        doc.write(content);
        doc.close();
      }
    }
  };

  const handleOpenInNewTab = () => {
    if (content) {
      const newWindow = window.open();
      if (newWindow) {
        newWindow.document.write(content);
        newWindow.document.close();
      }
    }
  };

  const handleFullscreen = () => {
    if (iframeRef.current) {
      if (iframeRef.current.requestFullscreen) {
        iframeRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="bg-gray-100 border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">Preview</span>
        <div className="flex gap-1">
          <button
            onClick={handleRefresh}
            className="p-1 hover:bg-gray-200 rounded text-gray-600 hover:text-gray-800"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={handleFullscreen}
            className="p-1 hover:bg-gray-200 rounded text-gray-600 hover:text-gray-800"
            title="Fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleOpenInNewTab}
            className="p-1 hover:bg-gray-200 rounded text-gray-600 hover:text-gray-800"
            title="Open in New Tab"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="flex-1">
        {content ? (
          <iframe
            ref={iframeRef}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            title="Preview"
          />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">
            <div className="text-center">
              <p className="text-lg mb-2">No content to preview</p>
              <p className="text-sm">Start editing a file to see the preview</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};