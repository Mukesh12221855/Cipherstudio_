import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';

interface ProjectManagerProps {
  onProjectLoad: (projectId: string, files: Record<string, string>) => void;
  onProjectSave: (projectId: string, files: Record<string, string>) => void;
  currentFiles: Record<string, string>;
}

const ProjectManager: React.FC<ProjectManagerProps> = ({
  onProjectLoad,
  onProjectSave,
  currentFiles,
}) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [projectId, setProjectId] = useState<string>('');
  const [savedProjects, setSavedProjects] = useState<string[]>([]);

  useEffect(() => {
    const projects = Object.keys(localStorage).filter(key => key.startsWith('cipherstudio-project-'));
    setSavedProjects(projects.map(key => key.replace('cipherstudio-project-', '')));
  }, []);

  const createNewProject = () => {
    const newId = uuidv4();
    setProjectId(newId);
    onProjectLoad(newId, {});
  };

  const saveProject = () => {
    if (projectId && currentFiles) {
      localStorage.setItem(`cipherstudio-project-${projectId}`, JSON.stringify(currentFiles));
      setSavedProjects(prev => [...prev.filter(id => id !== projectId), projectId]);
      onProjectSave(projectId, currentFiles);
    }
  };

  const loadProject = (id: string) => {
    const savedData = localStorage.getItem(`cipherstudio-project-${id}`);
    if (savedData) {
      const files = JSON.parse(savedData);
      setProjectId(id);
      onProjectLoad(id, files);
    }
  };

  const deleteProject = (id: string) => {
    localStorage.removeItem(`cipherstudio-project-${id}`);
    setSavedProjects(prev => prev.filter(projectId => projectId !== id));
    if (projectId === id) {
      setProjectId('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-4 bg-white dark:bg-gray-900 border-b"
    >
      <div className="flex items-center space-x-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={createNewProject}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          New Project
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={saveProject}
          disabled={!projectId}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Save Project
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300"
          aria-label="Toggle theme"
        >
          <motion.svg
            initial={false}
            animate={{
              rotate: resolvedTheme === 'dark' ? 180 : 0,
              scale: resolvedTheme === 'dark' ? 1 : 0.8,
            }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-5 h-5 text-yellow-500 dark:text-blue-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <motion.path
              initial={false}
              animate={{
                d: resolvedTheme === 'dark'
                  ? "M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"
                  : "M10 2L13.09 8.26L20 9L14 14.74L15.18 21.02L10 17.77L4.82 21.02L6 14.74L0 9L6.91 8.26L10 2Z"
              }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            />
          </motion.svg>
        </motion.button>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          Project ID: {projectId || 'None'}
        </span>
      </div>
      {savedProjects.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4"
        >
          <h4 className="text-sm font-semibold mb-2">Saved Projects:</h4>
          <div className="flex flex-wrap gap-2">
            {savedProjects.map(id => (
              <motion.div
                key={id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded"
              >
                <button
                  onClick={() => loadProject(id)}
                  className="text-blue-500 hover:text-blue-700"
                >
                  {id.slice(0, 8)}...
                </button>
                <button
                  onClick={() => deleteProject(id)}
                  className="text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ProjectManager;
