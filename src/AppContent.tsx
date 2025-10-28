import { useState, useCallback } from 'react';
import { SandpackProvider, SandpackCodeEditor, SandpackPreview } from '@codesandbox/sandpack-react';
import { motion } from 'framer-motion';
import FileTree from './components/FileTree';
import ProjectManager from './components/ProjectManager';
import ThemeToggle from './components/ThemeToggle';
import ResizableTwoPane from './components/ResizableTwoPane';
import FileImportButton from './components/FileImportButton';
import { ArrowRightLeft, RotateCcw } from 'lucide-react';

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
}

function App() {
  const [files, setFiles] = useState<Record<string, string>>({
    '/App.js': `import React from 'react';
import './styles.css';

export default function Hello() {
  console.log('Hello from CipherStudio!'); // Output visible in preview console
  return <h1>Hello CipherStudio</h1>
}
`,
    '/styles.css': `body { font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto; }`,
  });
  const [selectedFile, setSelectedFile] = useState('App.js');
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [swapPanes, setSwapPanes] = useState(false);

  const buildFileTree = (files: Record<string, string>): FileNode[] => {
    const root: FileNode = { name: 'root', type: 'folder', children: [] };
    Object.keys(files).forEach(path => {
      const parts = path.slice(1).split('/'); // Remove leading /
      let current = root;
      parts.forEach((part, index) => {
        const existing = current.children?.find(c => c.name === part);
        if (existing) {
          current = existing;
        } else {
          const newNode: FileNode = {
            name: part,
            type: index === parts.length - 1 ? 'file' : 'folder',
            children: index === parts.length - 1 ? undefined : []
          };
          current.children = current.children || [];
          current.children.push(newNode);
          current = newNode;
        }
      });
    });
    return root.children || [];
  };

  const fileTree: FileNode[] = buildFileTree(files);

  const handleFileSelect = (name: string) => {
    setSelectedFile(name);
  };

  const handleFileCreate = (name: string, type: 'file' | 'folder' = 'file') => {
    if (type === 'file') {
      setFiles(prev => ({ ...prev, ['/' + name]: '' }));
      setSelectedFile(name);
    } else {
      // For folders, we might need to handle differently, but for now, just create a placeholder
      setFiles(prev => ({ ...prev, ['/' + name + '/.gitkeep']: '' }));
    }
  };

  const handleFileDelete = (name: string) => {
    const copy = { ...files };
    delete copy['/' + name];
    setFiles(copy);
    setSelectedFile(Object.keys(copy)[0]?.replace('/', '') ?? '');
  };

  const handleImport = (fileList: FileList | null) => {
    if (!fileList) return;
    const map: Record<string, string> = {};
    let loadedCount = 0;
    Array.from(fileList).forEach(f => {
      const key = '/' + (f.webkitRelativePath || f.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        map[key] = String(e.target?.result || '');
        loadedCount++;
        // when all files are read, update state
        if (loadedCount === fileList.length) {
          setFiles(prev => ({ ...prev, ...map }));
          // Set the first imported file as selected
          const firstFile = Object.keys(map)[0]?.replace('/', '');
          if (firstFile) setSelectedFile(firstFile);
        }
      };
      reader.readAsText(f);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <motion.header initial={{ y: -10, opacity: 0 }} animate={{ y:0, opacity:1 }} className="flex items-center justify-between p-4 border-b bg-white/50 dark:bg-gray-800/50 backdrop-blur">
        <div className="flex items-center gap-3">
          <h1 className="font-semibold text-lg">CipherStudio</h1>
          <ProjectManager onProjectLoad={() => {}} onProjectSave={() => {}} currentFiles={files} />
        </div>
        <div className="flex items-center gap-3">
          <FileImportButton onFiles={handleImport} />
          <button
            onClick={() => setOrientation(orientation === 'horizontal' ? 'vertical' : 'horizontal')}
            className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            title="Toggle orientation"
          >
            <RotateCcw size={16} />
          </button>
          <button
            onClick={() => setSwapPanes(!swapPanes)}
            className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            title="Swap panes"
          >
            <ArrowRightLeft size={16} />
          </button>
          <ThemeToggle />
        </div>
      </motion.header>

      <motion.div className="flex h-[calc(100vh-64px)]">
        <motion.aside
          initial={{ x: -20, opacity: 0 }}
          animate={{ x:0, opacity:1 }}
          transition={{ duration: 0.5 }}
          className="w-64 bg-white dark:bg-gray-800 border-r shadow-lg"
        >
          <FileTree
            files={fileTree}
            onFileSelect={handleFileSelect}
            onFileCreate={(name, type) => handleFileCreate(name, type)}
            onFileDelete={handleFileDelete}
            selectedFile={selectedFile}
          />
        </motion.aside>

        <div className="flex-1 p-4">
          <SandpackProvider
            template="react"
            files={files}
            options={{
              activeFile: `/${selectedFile}`,
              visibleFiles: Object.keys(files),
            }}
          >
            <motion.div
              key={`${orientation}-${swapPanes}`} // Key to trigger re-animation on change
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <ResizableTwoPane leftMin={300} rightMin={300} orientation={orientation}>
                {swapPanes ? (
                  <SandpackPreview />
                ) : (
                  <SandpackCodeEditor />
                )}
                {swapPanes ? (
                  <SandpackCodeEditor />
                ) : (
                  <SandpackPreview />
                )}
              </ResizableTwoPane>
            </motion.div>
          </SandpackProvider>
        </div>
      </motion.div>
    </div>
  );
}

export default App;
