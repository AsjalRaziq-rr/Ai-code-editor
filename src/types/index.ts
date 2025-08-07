export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileNode[];
}

export interface ConsoleMessage {
  id: number;
  type: 'log' | 'error' | 'warn' | 'info' | 'success';
  message: string;
  timestamp: Date;
}

export interface BuildError {
  line: number;
  column: number;
  message: string;
  severity: 'error' | 'warning';
}

export interface ExecutionResult {
  html: string;
  errors: BuildError[];
}