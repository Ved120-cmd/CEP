import { useState, useRef } from 'react';
import { HiCloudUpload, HiDocument, HiX } from 'react-icons/hi';
import toast from 'react-hot-toast';

const ALLOWED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const ALLOWED_EXTENSIONS = ['.pdf', '.docx'];

export default function FileUpload({ onFileSelect, disabled = false }) {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const inputRef = useRef(null);

  const validateFile = (file) => {
    const ext = '.' + file.name.split('.').pop().toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext) && !ALLOWED_TYPES.includes(file.type)) {
      toast.error('Only PDF and DOCX files are allowed');
      return false;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be under 10 MB');
      return false;
    }
    return true;
  };

  const handleFile = (file) => {
    if (!validateFile(file)) return;
    setSelectedFile(file);
    onFileSelect?.(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const removeFile = () => {
    setSelectedFile(null);
    onFileSelect?.(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 cursor-pointer ${
          dragOver
            ? 'border-cyan-500/50 bg-cyan-500/5 glow-cyan'
            : 'border-white/10 hover:border-indigo-500/30 hover:bg-white/[0.02]'
        } ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])}
          disabled={disabled}
        />
        <div className={`mx-auto w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 ${
          dragOver ? 'bg-cyan-500/10' : 'bg-white/5'
        }`}>
          <HiCloudUpload className={`h-7 w-7 transition-colors ${dragOver ? 'text-cyan-400' : 'text-gray-500'}`} />
        </div>
        <p className="text-sm font-medium text-gray-300">
          Drag & drop your file here, or <span className="text-indigo-400 hover:text-indigo-300">browse</span>
        </p>
        <p className="text-xs text-gray-600 mt-2">PDF or DOCX only • Max 10 MB</p>
      </div>

      {selectedFile && (
        <div className="mt-3 flex items-center gap-3 glass-card rounded-xl p-4 animate-fade-up">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
            <HiDocument className="h-5 w-5 text-indigo-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{selectedFile.name}</p>
            <p className="text-xs text-gray-500">{(selectedFile.size / 1024).toFixed(1)} KB</p>
          </div>
          <button onClick={(e) => { e.stopPropagation(); removeFile(); }} className="p-1.5 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
            <HiX className="h-4 w-4 text-gray-500 hover:text-gray-300" />
          </button>
        </div>
      )}
    </div>
  );
}
