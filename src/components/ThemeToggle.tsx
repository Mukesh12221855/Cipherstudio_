import React from 'react';
import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggle = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <motion.button
      onClick={toggle}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-2 rounded-full border shadow-sm bg-white/80 dark:bg-gray-700/80 backdrop-blur"
      aria-label="Toggle theme"
      title="Toggle light / dark theme"
    >
      {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
    </motion.button>
  );
}
