import React, { useState, useRef } from 'react';
import { Upload, X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { uploadImage } from '../lib/supabase';

interface ImageUploadProps {
  onUploadSuccess: (url: string) => void;
  currentImageUrl?: string;
  label?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onUploadSuccess, currentImageUrl, label = "Upload Foto" }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(currentImageUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Basic validation
    if (!file.type.startsWith('image/')) {
      setError('File harus berupa gambar');
      return;
    }

    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      setError('Ukuran file maksimal 2MB');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const publicUrl = await uploadImage(file);
      setPreview(publicUrl);
      onUploadSuccess(publicUrl);
    } catch (err: any) {
      console.error('Upload error:', err);
      setError(err.message || 'Gagal mengunggah gambar. Pastikan bucket "images" sudah dibuat di Supabase.');
    } finally {
      setIsUploading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const clearPreview = () => {
    setPreview(null);
    onUploadSuccess('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-bold text-neutral-700 flex items-center gap-2">
        <Upload size={16} /> {label}
      </label>
      
      <div 
        onClick={!isUploading ? triggerFileInput : undefined}
        className={`relative group cursor-pointer border-2 border-dashed rounded-2xl p-4 transition-all flex flex-col items-center justify-center min-h-[150px] ${
          isUploading ? 'bg-neutral-50 border-neutral-200' : 
          error ? 'bg-red-50 border-red-200' : 
          preview ? 'bg-indigo-50 border-indigo-200' : 
          'bg-neutral-50 border-neutral-200 hover:border-indigo-400 hover:bg-white'
        }`}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept="image/*"
        />

        {isUploading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            <p className="text-sm font-bold text-neutral-500">Mengunggah...</p>
          </div>
        ) : preview ? (
          <div className="relative w-full h-full flex flex-col items-center gap-3">
            <div className="w-24 h-24 rounded-xl overflow-hidden shadow-md border-2 border-white">
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
              <CheckCircle2 size={16} /> Berhasil diunggah
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); clearPreview(); }}
              className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-all"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-neutral-400 group-hover:text-indigo-500">
            <Upload size={32} />
            <p className="text-sm font-bold">Klik untuk pilih foto</p>
            <p className="text-xs">Maksimal 2MB (JPG, PNG)</p>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-500 text-xs font-bold mt-1">
          <AlertCircle size={14} /> {error}
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
