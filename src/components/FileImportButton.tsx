import React from 'react';

interface FileImportProps {
  onFiles: (files: FileList | null) => void;
}

/**
 * FileImportButton supports selecting files or folders (using webkitdirectory).
 * Calls onFiles with the selected FileList.
 */
export default function FileImportButton({ onFiles }: FileImportProps) {
  return (
    <label className="inline-flex items-center gap-2 p-2 rounded-md border bg-white/80 dark:bg-gray-700/80 cursor-pointer">
      <input
        type="file"
        style={{ display: 'none' }}
        // @ts-ignore webkitdirectory isn't standard but supported by Chrome-based browsers
        webkitdirectory="true"
        multiple
        onChange={(e) => onFiles(e.target.files)}
      />
      📁 Import files/folder
    </label>
  );
}
