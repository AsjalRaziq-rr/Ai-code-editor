import React, { useState } from 'react';
import { 
  File, 
  Folder, 
  FolderOpen, 
  Plus, 
  Trash2, 
  Download, 
  Upload 
} from 'lucide-react';
import type { FileNode } from '../types';

interface FileExplorerProps {
  files: FileNode[];
  activeFileId: string;
  onFileSelect: (fileId: string) => void;
  onFileCreate: (name: string, type: 'file' | 'folder') => void;
  onFileDelete: (fileId: string) => void;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({
  files,
  activeFileId,
  onFileSelect,
  onFileCreate,
  onFileDelete
}) => {
  const [showCreateInput, setShowCreateInput] = useState(false);
  const [createType, setCreateType] = useState<'file' | 'folder'>('file');
  const [newItemName, setNewItemName] = useState('');

  const handleCreate = () => {
    if (newItemName.trim()) {
      onFileCreate(newItemName.trim(), createType);
      setNewItemName('');
      setShowCreateInput(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCreate();
    } else if (e.key === 'Escape') {
      setShowCreateInput(false);
      setNewItemName('');
    }
  };

  const getFileIcon = (file: FileNode) => {
    if (file.type === 'folder') {
      return <Folder className="w-4 h-4 text-blue-400" />;
    }
    
    const ext = file.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'html':
        return <File className="w-4 h-4 text-orange-400" />;
      case 'css':
        return <File className="w-4 h-4 text-blue-400" />;
      case 'js':
      case 'jsx':
        return <File className="w-4 h-4 text-yellow-400" />;
      case 'ts':
      case 'tsx':
        return <File className="w-4 h-4 text-blue-500" />;
      default:
        return <File className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="bg-gray-700 border-b border-gray-600 p-3">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-gray-200">Explorer</h2>
          <div className="flex gap-1">
            <button
              onClick={() => {
                setCreateType('file');
                setShowCreateInput(true);
              }}
              className="p-1 hover:bg-gray-600 rounded text-gray-300 hover:text-white"
              title="New File"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setCreateType('folder');
                setShowCreateInput(true);
              }}
              className="p-1 hover:bg-gray-600 rounded text-gray-300 hover:text-white"
              title="New Folder"
            >
              <Folder className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showCreateInput && (
          <div className="mb-2">
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyDown={handleKeyPress}
              onBlur={() => {
                if (!newItemName.trim()) {
                  setShowCreateInput(false);
                }
              }}
              placeholder={`New ${createType} name`}
              className="w-full px-2 py-1 text-xs bg-gray-600 border border-gray-500 rounded text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              autoFocus
            />
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          {files.map((file) => (
            <div
              key={file.id}
              className={`flex items-center gap-2 px-2 py-1 rounded cursor-pointer hover:bg-gray-700 ${
                file.id === activeFileId ? 'bg-gray-600' : ''
              }`}
              onClick={() => file.type === 'file' && onFileSelect(file.id)}
            >
              {getFileIcon(file)}
              <span className="text-sm text-gray-200 flex-1 truncate">
                {file.name}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onFileDelete(file.id);
                }}
                className="p-1 hover:bg-gray-600 rounded text-gray-400 hover:text-red-400 opacity-0 group-hover:opacity-100"
                title="Delete"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-600 p-2">
        <div className="flex gap-1">
          <button
            className="flex-1 flex items-center justify-center gap-1 px-2 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded text-gray-300"
            title="Export Project"
          >
            <Download className="w-3 h-3" />
            Export
          </button>
          <button
            className="flex-1 flex items-center justify-center gap-1 px-2 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded text-gray-300"
            title="Import Project"
          >
            <Upload className="w-3 h-3" />
            Import
          </button>
        </div>
      </div>
    </div>
  );
};