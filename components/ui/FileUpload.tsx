'use client';

import { useState, useRef } from 'react';
import { Upload, X, FileText, Image as ImageIcon } from 'lucide-react';

interface FileUploadProps {
  label: string;
  accept?: string;
  multiple?: boolean;
  required?: boolean;
  onChange: (files: File[]) => void;
  error?: string;
}

export function FileUpload({ label, accept = '*', multiple = false, required, onChange, error }: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (newFiles: FileList | null) => {
    if (!newFiles) return;
    const arr = Array.from(newFiles);
    const updated = multiple ? [...files, ...arr] : arr;
    setFiles(updated);
    onChange(updated);
  };

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onChange(updated);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-[#0f172a]">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all
          ${dragging ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#e2e8f0] hover:border-[#2563EB] hover:bg-[#EFF6FF]/50'}
          ${error ? 'border-red-400' : ''}`}
      >
        <Upload size={24} className="mx-auto mb-2 text-[#64748b]" />
        <p className="text-sm text-[#0f172a] font-medium">Drop files here or click to upload</p>
        <p className="text-xs text-[#64748b] mt-1">
          {accept.includes('image') ? 'Images and PDF accepted' : 'PDF, images accepted'} · Max 10MB per file
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <ul className="space-y-2 mt-2">
          {files.map((file, i) => {
            const isImage = file.type.startsWith('image/');
            return (
              <li key={i} className="flex items-center gap-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-4 py-2.5">
                {isImage ? (
                  <ImageIcon size={16} className="text-[#2563EB] flex-shrink-0" />
                ) : (
                  <FileText size={16} className="text-[#2563EB] flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-[#0f172a] truncate">{file.name}</p>
                  <p className="text-xs text-[#64748b]">{formatSize(file.size)}</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                  className="text-[#64748b] hover:text-red-500 transition-colors"
                  aria-label="Remove file"
                >
                  <X size={14} />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
