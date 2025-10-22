import React, { useState, useCallback } from 'react';
import Button from './Button';
import Card from './Card';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  isLoading: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, isLoading }) => {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  }, [onFileUpload]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <Card className="max-w-2xl mx-auto text-center">
      <div className="p-8 sm:p-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Upload a Photo of Your Room</h2>
        <p className="text-gray-600 mb-6">Let our AI analyze your space and recommend the perfect flooring.</p>
        
        <form id="form-file-upload" onDragEnter={handleDrag} onSubmit={(e) => e.preventDefault()}>
          <input ref={inputRef} type="file" id="input-file-upload" className="hidden" accept="image/*" onChange={handleChange} disabled={isLoading} />
          <label 
            id="label-file-upload" 
            htmlFor="input-file-upload" 
            className={`relative block w-full border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${dragActive ? "border-indigo-600 bg-indigo-50" : "border-gray-300 hover:border-gray-400"}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div>
              <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="mt-2 text-sm text-gray-600">
                <span className="font-semibold text-indigo-600">Drag & drop</span> a file here or click to upload
              </p>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
            </div>
          </label>
        </form>
        <div className="mt-6">
          <Button onClick={onButtonClick} isLoading={isLoading} disabled={isLoading}>
            {isLoading ? 'Analyzing...' : 'Choose a file'}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default FileUpload;
