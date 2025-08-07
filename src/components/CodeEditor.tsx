import React, { useCallback } from 'react';
import Editor from '@monaco-editor/react';
import type { FileNode, BuildError } from '../types';

interface CodeEditorProps {
  file: FileNode | undefined;
  onChange: (fileId: string, content: string) => void;
  errors: BuildError[];
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ file, onChange, errors }) => {
  const handleEditorChange = useCallback((value: string | undefined) => {
    if (file && value !== undefined) {
      onChange(file.id, value);
    }
  }, [file, onChange]);

  const getLanguage = (filename: string): string => {
    const ext = filename.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'html':
        return 'html';
      case 'css':
        return 'css';
      case 'js':
        return 'javascript';
      case 'ts':
        return 'typescript';
      case 'tsx':
        return 'typescript';
      case 'jsx':
        return 'javascript';
      case 'json':
        return 'json';
      case 'md':
        return 'markdown';
      default:
        return 'plaintext';
    }
  };

  if (!file) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400">
        <div className="text-center">
          <p className="text-lg mb-2">No file selected</p>
          <p className="text-sm">Select a file from the explorer to start editing</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="bg-gray-800 border-b border-gray-700 px-4 py-2 flex items-center justify-between">
        <span className="text-sm font-medium">{file.name}</span>
        {errors.length > 0 && (
          <span className="text-red-400 text-xs">
            {errors.length} error{errors.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>
      
      <div className="flex-1">
        <Editor
          height="100%"
          language={getLanguage(file.name)}
          value={file.content || ''}
          onChange={handleEditorChange}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            insertSpaces: true,
            wordWrap: 'on',
            folding: true,
            lineDecorationsWidth: 10,
            lineNumbersMinChars: 3,
            glyphMargin: true,
            scrollbar: {
              vertical: 'visible',
              horizontal: 'visible',
              useShadows: false,
              verticalHasArrows: false,
              horizontalHasArrows: false,
            },
          }}
        />
      </div>
    </div>
  );
};