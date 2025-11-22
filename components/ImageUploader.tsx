import React, { useCallback } from 'react';
import { Upload, ImagePlus, X } from 'lucide-react';
import { ImageFile } from '../types';

interface ImageUploaderProps {
  selectedImage: ImageFile | null;
  onImageSelect: (file: ImageFile | null) => void;
  disabled?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ selectedImage, onImageSelect, disabled }) => {
  
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Extract standard base64 data (remove data:image/xxx;base64, prefix)
      const rawBase64 = base64String.split(',')[1];
      
      onImageSelect({
        data: rawBase64,
        mimeType: file.type,
        preview: URL.createObjectURL(file),
      });
    };
    reader.readAsDataURL(file);
    
    // Reset value to allow re-selecting same file
    event.target.value = '';
  }, [onImageSelect]);

  const handleClear = () => {
    onImageSelect(null);
  };

  if (selectedImage) {
    return (
      <div className="relative group rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-900 shadow-xl h-64 md:h-96 flex items-center justify-center">
        <img 
          src={selectedImage.preview} 
          alt="Preview" 
          className="w-full h-full object-contain"
        />
        {!disabled && (
          <button 
            onClick={handleClear}
            className="absolute top-4 right-4 p-2 bg-red-500/80 hover:bg-red-500 text-white rounded-full backdrop-blur-sm transition-all shadow-lg opacity-0 group-hover:opacity-100"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <p className="text-white text-sm font-medium text-center">Original Image</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative h-64 md:h-96 rounded-2xl border-2 border-dashed transition-all duration-300 ${
      disabled 
        ? 'border-slate-700 bg-slate-900/50 opacity-50 cursor-not-allowed' 
        : 'border-slate-600 bg-slate-800/30 hover:bg-slate-800/50 hover:border-yellow-400/50 cursor-pointer group'
    }`}>
      <input 
        type="file" 
        accept="image/*" 
        onChange={handleFileChange}
        disabled={disabled}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 group-hover:text-yellow-400 transition-colors">
        <div className="p-4 rounded-full bg-slate-800 border border-slate-700 group-hover:border-yellow-400/30 group-hover:bg-slate-800/80 group-hover:shadow-lg group-hover:shadow-yellow-400/10 transition-all mb-4">
          <ImagePlus className="w-10 h-10" />
        </div>
        <p className="text-lg font-medium text-slate-300 group-hover:text-white mb-2">Drop an image here</p>
        <p className="text-sm text-slate-500 group-hover:text-slate-400">or click to browse</p>
      </div>
    </div>
  );
};
