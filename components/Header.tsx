import React from 'react';
import { Wand2, Image as ImageIcon } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 md:px-8 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-yellow-400 rounded-lg shadow-lg shadow-yellow-400/20">
            <Wand2 className="w-6 h-6 text-slate-900" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Nano Banana Editor</h1>
            <p className="text-xs text-slate-400 font-medium">Powered by Gemini 2.5 Flash Image</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-800/50 rounded-full border border-slate-700">
          <ImageIcon className="w-4 h-4 text-yellow-400" />
          <span className="text-xs text-slate-300">AI Image Manipulation</span>
        </div>
      </div>
    </header>
  );
};
