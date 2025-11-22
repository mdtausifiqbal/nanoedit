import React, { useState } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultViewer } from './components/ResultViewer';
import { ImageFile, EditState, AppStatus } from './types';
import { editImageWithGemini } from './services/geminiService';
import { Send, RefreshCw, Info } from 'lucide-react';

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<ImageFile | null>(null);
  const [prompt, setPrompt] = useState('');
  const [editState, setEditState] = useState<EditState>({
    isLoading: false,
    error: null,
    generatedImage: null,
  });

  const handleImageSelect = (file: ImageFile | null) => {
    setSelectedImage(file);
    setEditState({ isLoading: false, error: null, generatedImage: null });
    if (!file) {
        setPrompt('');
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage || !prompt.trim()) return;

    setEditState(prev => ({ ...prev, isLoading: true, error: null, generatedImage: null }));

    try {
      const resultBase64 = await editImageWithGemini(
        selectedImage.data,
        selectedImage.mimeType,
        prompt
      );
      
      setEditState({
        isLoading: false,
        error: null,
        generatedImage: resultBase64,
      });
    } catch (err: any) {
      setEditState({
        isLoading: false,
        error: err.message || "Something went wrong during generation.",
        generatedImage: null,
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleGenerate();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-yellow-500/30">
      <Header />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        
        {/* Hero / Intro */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Remix your photos with <span className="text-yellow-400 inline-block transform hover:skew-x-12 transition-transform cursor-default">Words</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Upload an image, describe the changes, and let Gemini 2.5 Flash Image handle the rest.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 xl:gap-12 items-start">
          
          {/* Left Column: Input */}
          <div className="space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    Input Image
                </label>
                {selectedImage && (
                    <span className="text-xs text-slate-500 font-mono">{selectedImage.mimeType}</span>
                )}
              </div>
              
              <ImageUploader 
                selectedImage={selectedImage} 
                onImageSelect={handleImageSelect}
                disabled={editState.isLoading} 
              />

              <div className="mt-6 relative">
                <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                        <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                        Your Edit Prompt
                    </label>
                </div>
                <div className="relative group">
                    <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="E.g., 'Add a pair of sunglasses', 'Make it a watercolor painting', 'Change background to space'..."
                    className="w-full h-32 bg-slate-800 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-transparent resize-none transition-all"
                    disabled={editState.isLoading || !selectedImage}
                    />
                    <div className="absolute bottom-3 right-3">
                         <button
                            onClick={handleGenerate}
                            disabled={!selectedImage || !prompt.trim() || editState.isLoading}
                            className={`p-3 rounded-lg flex items-center justify-center transition-all shadow-lg ${
                                !selectedImage || !prompt.trim() || editState.isLoading
                                ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                                : 'bg-yellow-400 text-slate-900 hover:bg-yellow-300 hover:scale-105'
                            }`}
                            title="Generate"
                        >
                            {editState.isLoading ? (
                                <RefreshCw className="w-5 h-5 animate-spin" />
                            ) : (
                                <Send className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>
                <div className="flex items-start gap-2 mt-3 text-xs text-slate-500">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>Be specific about what you want to change. Try "Add a red hat" instead of just "hat".</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl shadow-2xl backdrop-blur-sm h-full min-h-[500px] flex flex-col">
               <div className="flex items-center justify-between mb-4">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    Result
                </label>
                {editState.generatedImage && (
                    <span className="text-xs text-green-400 font-medium animate-pulse">Generation Complete</span>
                )}
              </div>

              <div className="flex-1 flex flex-col">
                 <ResultViewer 
                    isLoading={editState.isLoading} 
                    generatedImage={editState.generatedImage}
                    error={editState.error}
                 />
                 
                 {editState.generatedImage && (
                    <div className="mt-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                        <h4 className="text-sm font-semibold text-slate-300 mb-2">Last Used Prompt</h4>
                        <p className="text-slate-400 text-sm italic">"{prompt}"</p>
                    </div>
                 )}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
