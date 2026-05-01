"use client";
import React, { useCallback, useState } from "react";
import { Upload, X, File } from "lucide-react";

interface FileUploadProps {
  name: string;
  label: string;
  value: File | null;
  onChange: (file: File | null) => void;
  error?: string;
  touched?: boolean;
  accept?: string;
  multiple?: boolean;
  required?: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({
  name,
  label,
  value,
  onChange,
  error,
  touched,
  accept = "*/*",
  required,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const showError = touched && error;

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) {
        onChange(files[0]);
      }
    },
    [onChange],
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        onChange(files[0]);
      }
    },
    [onChange],
  );

  const handleRemove = useCallback(() => {
    onChange(null);
  }, [onChange]);

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {!value ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            border-2 border-dashed rounded-xl p-6 text-center transition-all duration-200
            ${isDragging ? "border-emerald-500 bg-emerald-50" : "border-gray-300 bg-gray-50"}
            ${showError ? "border-red-500" : "hover:border-emerald-400"}
          `}
        >
          <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 mb-2">
            Drag & drop a file here, or click to select
          </p>
          <input
            type="file"
            id={name}
            name={name}
            onChange={handleFileSelect}
            accept={accept}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => document.getElementById(name)?.click()}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Browse Files
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-2">
            <File className="w-5 h-5 text-emerald-600" />
            <span className="text-sm text-gray-700">{value.name}</span>
            <span className="text-xs text-gray-500">
              ({(value.size / 1024).toFixed(2)} KB)
            </span>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="p-1 hover:bg-gray-200 rounded transition-colors"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      )}

      {showError && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default FileUpload;
