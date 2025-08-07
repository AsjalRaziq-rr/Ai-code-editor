import React, { useState, useCallback } from 'react';
import { Allotment } from 'allotment';
import 'allotment/dist/style.css';
import { CodeEditor } from './components/CodeEditor';
import { FileExplorer } from './components/FileExplorer';
import { Preview } from './components/Preview';
import { Console } from './components/Console';
import { AIAssistant } from './components/AIAssistant';
import { BuildStatus } from './components/BuildStatus';
import { FileManager } from './utils/fileManager';
import { CodeExecutor } from './utils/codeExecutor';
import type { FileNode, ConsoleMessage, BuildError } from './types';

const fileManager = new FileManager();
const codeExecutor = new CodeExecutor();

function App() {
  const [files, setFiles] = useState<FileNode[]>([
    {
      id: '1',
      name: 'index.html',
      type: 'file',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My App</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .container {
            background: white;
            padding: 2rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            text-align: center;
            max-width: 500px;
        }
        h1 {
            color: #333;
            margin-bottom: 1rem;
        }
        button {
            background: #667eea;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            margin: 10px;
        }
        button:hover {
            background: #5a6fd8;
        }
        #output {
            margin-top: 20px;
            padding: 10px;
            background: #f5f5f5;
            border-radius: 5px;
            min-height: 50px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to AI Code Editor</h1>
        <p>This is a live preview of your code!</p>
        <button onclick="showMessage()">Click Me!</button>
        <button onclick="changeColor()">Change Color</button>
        <div id="output">Click a button to see the magic!</div>
    </div>

    <script>
        function showMessage() {
            document.getElementById('output').innerHTML = 
                '<h3>Hello from JavaScript!</h3><p>Time: ' + new Date().toLocaleTimeString() + '</p>';
        }

        function changeColor() {
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            document.querySelector('.container').style.background = randomColor;
            document.getElementById('output').innerHTML = 
                '<p>Background changed to: ' + randomColor + '</p>';
        }
    </script>
</body>
</html>`
    }
  ]);
  
  const [activeFileId, setActiveFileId] = useState<string>('1');
  const [previewContent, setPreviewContent] = useState<string>('');
  const [consoleMessages, setConsoleMessages] = useState<ConsoleMessage[]>([]);
  const [buildErrors, setBuildErrors] = useState<BuildError[]>([]);
  const [isBuilding, setIsBuilding] = useState(false);

  const activeFile = files.find(f => f.id === activeFileId);

  const updatePreview = useCallback(async (content: string) => {
    setIsBuilding(true);
    setBuildErrors([]);
    
    try {
      const result = await codeExecutor.execute(content);
      setPreviewContent(result.html);
      
      if (result.errors.length > 0) {
        setBuildErrors(result.errors);
        setConsoleMessages(prev => [
          ...prev,
          ...result.errors.map(error => ({
            id: Date.now() + Math.random(),
            type: 'error' as const,
            message: error.message,
            timestamp: new Date()
          }))
        ]);
      } else {
        setConsoleMessages(prev => [
          ...prev,
          {
            id: Date.now(),
            type: 'success',
            message: 'Code executed successfully',
            timestamp: new Date()
          }
        ]);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setBuildErrors([{
        line: 1,
        column: 1,
        message: errorMessage,
        severity: 'error'
      }]);
      setConsoleMessages(prev => [
        ...prev,
        {
          id: Date.now(),
          type: 'error',
          message: errorMessage,
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsBuilding(false);
    }
  }, []);

  const handleFileChange = useCallback((fileId: string, content: string) => {
    setFiles(prev => prev.map(file => 
      file.id === fileId ? { ...file, content } : file
    ));
    
    if (fileId === activeFileId) {
      updatePreview(content);
    }
  }, [activeFileId, updatePreview]);

  const handleFileSelect = useCallback((fileId: string) => {
    setActiveFileId(fileId);
    const file = files.find(f => f.id === fileId);
    if (file?.content) {
      updatePreview(file.content);
    }
  }, [files, updatePreview]);

  const handleFileCreate = useCallback((name: string, type: 'file' | 'folder') => {
    const newFile: FileNode = {
      id: Date.now().toString(),
      name,
      type,
      content: type === 'file' ? '' : undefined
    };
    setFiles(prev => [...prev, newFile]);
  }, []);

  const handleFileDelete = useCallback((fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
    if (fileId === activeFileId && files.length > 1) {
      const remainingFiles = files.filter(f => f.id !== fileId);
      setActiveFileId(remainingFiles[0]?.id || '');
    }
  }, [activeFileId, files]);

  const handleAIGenerate = useCallback(async (prompt: string) => {
    setConsoleMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        type: 'info',
        message: `AI: Generating code for "${prompt}"`,
        timestamp: new Date()
      }
    ]);

    // Simulate AI code generation
    setTimeout(() => {
      setConsoleMessages(prev => [
        ...prev,
        {
          id: Date.now(),
          type: 'success',
          message: 'AI: Code generation completed',
          timestamp: new Date()
        }
      ]);
    }, 2000);
  }, []);

  // Initialize preview with active file content
  React.useEffect(() => {
    if (activeFile?.content) {
      updatePreview(activeFile.content);
    }
  }, []);

  return (
    <div className="h-screen bg-gray-900 text-white flex flex-col">
      <header className="bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">AI Code Editor</h1>
        <BuildStatus isBuilding={isBuilding} errors={buildErrors} />
      </header>

      <div className="flex-1 flex">
        <Allotment>
          <Allotment.Pane preferredSize={250} minSize={200}>
            <div className="h-full bg-gray-800 border-r border-gray-700">
              <FileExplorer
                files={files}
                activeFileId={activeFileId}
                onFileSelect={handleFileSelect}
                onFileCreate={handleFileCreate}
                onFileDelete={handleFileDelete}
              />
            </div>
          </Allotment.Pane>

          <Allotment.Pane>
            <Allotment vertical>
              <Allotment.Pane>
                <Allotment>
                  <Allotment.Pane>
                    <div className="h-full bg-gray-900">
                      <CodeEditor
                        file={activeFile}
                        onChange={handleFileChange}
                        errors={buildErrors}
                      />
                    </div>
                  </Allotment.Pane>

                  <Allotment.Pane>
                    <div className="h-full bg-white">
                      <Preview content={previewContent} />
                    </div>
                  </Allotment.Pane>
                </Allotment>
              </Allotment.Pane>

              <Allotment.Pane preferredSize={200} minSize={150}>
                <Allotment>
                  <Allotment.Pane>
                    <div className="h-full bg-gray-800">
                      <Console messages={consoleMessages} />
                    </div>
                  </Allotment.Pane>

                  <Allotment.Pane preferredSize={300}>
                    <div className="h-full bg-gray-800 border-l border-gray-700">
                      <AIAssistant onGenerate={handleAIGenerate} />
                    </div>
                  </Allotment.Pane>
                </Allotment>
              </Allotment.Pane>
            </Allotment>
          </Allotment.Pane>
        </Allotment>
      </div>
    </div>
  );
}

export default App;