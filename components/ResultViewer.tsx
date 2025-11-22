import React from 'react';
import { Download, Loader2, AlertCircle, Sparkles } from 'lucide-react';

interface ResultViewerProps {
  isLoading: boolean;
  generatedImage: string | null;
  error: string | null;
}

export const ResultViewer: React.FC<ResultViewerProps> = ({ isLoading, generatedImage, error }) => {
  
  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `nano-banana-edit-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (error) {
    return (
      <div className="h-64 md:h-96 rounded-2xl border-2 border-red-500/30 bg-red-500/5 flex flex-col items-center justify-center text-center p-6">
        <AlertCircle className="w-12 h-12 text-red-400 mb-4" />
        <h3 className="text-lg font-semibold text-red-200 mb-2">Generation Failed</h3>
        <p className="text-sm text-red-300 max-w-xs">{error}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="h-64 md:h-96 rounded-2xl border-2 border-slate-700 bg-slate-900/50 flex flex-col items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-yellow-400 rounded-full blur-xl opacity-20 animate-pulse"></div>
          <Loader2 className="relative w-12 h-12 text-yellow-400 animate-spin" />
        </div>
        <p className="mt-6 text-slate-300 font-medium animate-pulse">Gemini is dreaming...</p>
      </div>
    );
  }

  if (generatedImage) {
    return (
      <div className="relative group rounded-2xl overflow-hidden border-2 border-yellow-500/30 bg-slate-900 shadow-2xl shadow-yellow-500/10 h-64 md:h-96 flex items-center justify-center">
         {/* Background pattern for transparency */}
         <div className="absolute inset-0 opacity-20" style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%239C92AC' fill-opacity='0.1' fill-rule='evenodd'%3E%3Cpath d='M0 0h10v10H0V0zm10 10h10v10H10V10z'/%3E%3C/g%3E%3C/svg%3E")` 
         }}></div>

        <img 
          src={generatedImage} 
          alt="Generated Result" 
          className="relative w-full h-full object-contain z-10"
        />
        
        <div className="absolute bottom-4 right-4 z-20 flex gap-2">
           <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold rounded-full shadow-lg transition-transform transform hover:scale-105 active:scale-95"
          >
            <Download className="w-4 h-4" />
            Save Image
          </button>
        </div>
        
        <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-yellow-500/90 backdrop-blur text-slate-900 text-xs font-bold rounded-full shadow-lg flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          AI Edited
        </div>
      </div>
    );
  }

  // Empty state
  return (
    <div className="h-64 md:h-96 rounded-2xl border-2 border-dashed border-slate-700 bg-slate-800/20 flex flex-col items-center justify-center text-slate-500">
      <Sparkles className="w-10 h-10 mb-4 opacity-20" />
      <p className="text-sm">Your masterpiece will appear here</p>
    </div>
  );
};
