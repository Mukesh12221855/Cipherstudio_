import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface ResizableProps {
  leftMin?: number;
  rightMin?: number;
  orientation?: 'horizontal' | 'vertical'; // New prop for orientation
  children: [React.ReactNode, React.ReactNode]; // [left, right] or [top, bottom] based on orientation
}

/**
 * Enhanced resizable two-pane layout with animations and support for horizontal/vertical orientations.
 * Returns a container with two panes and a draggable divider.
 */
export default function ResizableTwoPane({
  leftMin = 200,
  rightMin = 200,
  orientation = 'horizontal',
  children
}: ResizableProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [leftWidth, setLeftWidth] = useState<number | null>(null);
  const [leftHeight, setLeftHeight] = useState<number | null>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!isDragging.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (orientation === 'horizontal') {
        const x = e.clientX - rect.left;
        const newLeft = Math.max(leftMin, Math.min(rect.width - rightMin, x));
        setLeftWidth(newLeft);
      } else {
        const y = e.clientY - rect.top;
        const newTop = Math.max(leftMin, Math.min(rect.height - rightMin, y));
        setLeftHeight(newTop);
      }
    };
    const stop = () => (isDragging.current = false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', stop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', stop);
    };
  }, [leftMin, rightMin, orientation]);

  const startDrag = () => {
    isDragging.current = true;
  };

  const isHorizontal = orientation === 'horizontal';

  return (
    <div
      ref={containerRef}
      className={`w-full h-full ${isHorizontal ? 'flex' : 'flex-col'}`}
      style={{ minHeight: 200 }}
    >
      <motion.div
        className="overflow-auto"
        style={{
          [isHorizontal ? 'width' : 'height']: isHorizontal
            ? (leftWidth ? leftWidth + 'px' : '50%')
            : (leftHeight ? leftHeight + 'px' : '50%'),
        }}
        animate={{
          [isHorizontal ? 'width' : 'height']: isHorizontal
            ? (leftWidth ? leftWidth + 'px' : '50%')
            : (leftHeight ? leftHeight + 'px' : '50%'),
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {children[0]}
      </motion.div>
      <motion.div
        onMouseDown={startDrag}
        className={`${
          isHorizontal ? 'w-2 cursor-col-resize' : 'h-2 cursor-row-resize'
        } z-10 bg-transparent hover:bg-gray-300/30`}
        style={{ touchAction: 'none' }}
        title="Drag to resize"
        whileHover={{ backgroundColor: 'rgba(156, 163, 175, 0.5)' }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="flex-1 overflow-auto"
        animate={{ flex: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {children[1]}
      </motion.div>
    </div>
  );
}
