import type { FileNode } from '../types';

export class FileManager {
  private files: Map<string, FileNode> = new Map();

  createFile(name: string, content: string = ''): FileNode {
    const file: FileNode = {
      id: Date.now().toString(),
      name,
      type: 'file',
      content
    };
    this.files.set(file.id, file);
    return file;
  }

  createFolder(name: string): FileNode {
    const folder: FileNode = {
      id: Date.now().toString(),
      name,
      type: 'folder',
      children: []
    };
    this.files.set(folder.id, folder);
    return folder;
  }

  updateFile(id: string, content: string): void {
    const file = this.files.get(id);
    if (file && file.type === 'file') {
      file.content = content;
    }
  }

  deleteFile(id: string): void {
    this.files.delete(id);
  }

  getFile(id: string): FileNode | undefined {
    return this.files.get(id);
  }

  getAllFiles(): FileNode[] {
    return Array.from(this.files.values());
  }

  exportProject(): string {
    const projectData = {
      files: this.getAllFiles(),
      timestamp: new Date().toISOString()
    };
    return JSON.stringify(projectData, null, 2);
  }

  importProject(data: string): FileNode[] {
    try {
      const projectData = JSON.parse(data);
      if (projectData.files && Array.isArray(projectData.files)) {
        this.files.clear();
        projectData.files.forEach((file: FileNode) => {
          this.files.set(file.id, file);
        });
        return this.getAllFiles();
      }
    } catch (error) {
      console.error('Failed to import project:', error);
    }
    return [];
  }
}