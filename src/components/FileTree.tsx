import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
}

interface FileTreeProps {
  files: FileNode[];
  onFileSelect: (fileName: string) => void;
  onFileCreate: (name: string, type: 'file' | 'folder') => void;
  onFileDelete: (name: string) => void;
  selectedFile: string | null;
}

const FileTree: React.FC<FileTreeProps> = ({
  files,
  onFileSelect,
  onFileCreate,
  onFileDelete,
  selectedFile,
}) => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [newItemName, setNewItemName] = useState('');
  const [isCreating, setIsCreating] = useState<'file' | 'folder' | null>(null);

  const toggleFolder = (folderName: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderName)) {
      newExpanded.delete(folderName);
    } else {
      newExpanded.add(folderName);
    }
    setExpandedFolders(newExpanded);
  };

  const handleCreate = () => {
    if (newItemName.trim()) {
      onFileCreate(newItemName.trim(), isCreating!);
      setNewItemName('');
      setIsCreating(null);
    }
  };

  const renderFileNode = (node: FileNode, depth = 0): React.JSX.Element => {
    const isExpanded = expandedFolders.has(node.name);
    const isSelected = selectedFile === node.name;

    return (
      <motion.div
        key={node.name}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.2 }}
        className={`ml-${depth * 4} py-1`}
      >
        <div className="flex items-center group">
          {node.type === 'folder' && (
            <button
              onClick={() => toggleFolder(node.name)}
              className="mr-1 text-gray-500 hover:text-gray-700"
            >
              {isExpanded ? '📁' : '📂'}
            </button>
          )}
          {node.type === 'file' && <span className="mr-1">📄</span>}
          <span
            className={`cursor-pointer hover:text-blue-500 ${
              isSelected ? 'text-blue-600 font-semibold' : ''
            }`}
            onClick={() => node.type === 'file' && onFileSelect(node.name)}
          >
            {node.name}
          </span>
          <button
            onClick={() => onFileDelete(node.name)}
            className="ml-2 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700"
          >
            🗑️
          </button>
        </div>
        {node.type === 'folder' && isExpanded && node.children && (
          <AnimatePresence>
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {node.children.map((child) => renderFileNode(child, depth + 1))}
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    );
  };

  return (
    <div className="p-4 bg-gray-100 dark:bg-gray-800 h-full">
      <h3 className="text-lg font-semibold mb-4">Files</h3>
      <div className="space-y-2">
        {files.map((file) => renderFileNode(file))}
      </div>
      <div className="mt-4 space-y-2">
        {isCreating && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex space-x-2"
          >
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCreate()}
              placeholder={`New ${isCreating} name`}
              className="flex-1 px-2 py-1 border rounded"
              autoFocus
            />
            <button
              onClick={handleCreate}
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Add
            </button>
            <button
              onClick={() => setIsCreating(null)}
              className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          </motion.div>
        )}
        {!isCreating && (
          <div className="flex space-x-2">
            <button
              onClick={() => setIsCreating('file')}
              className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
            >
              New File
            </button>
            <button
              onClick={() => setIsCreating('folder')}
              className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
            >
              New Folder
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileTree;
