import React, { useState, useCallback, useRef } from 'react';
import { PHOTO_STYLES, GeneratedImage } from './types';
import { generateStyledPhoto } from './services/geminiService';
import { PhotoCard } from './components/PhotoCard';
import { Button } from './components/Button';

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [results, setResults] = useState<GeneratedImage[]>(
    PHOTO_STYLES.map(style => ({ styleId: style.id, status: 'idle' }))
  );
  const [isGlobalLoading, setIsGlobalLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size should be less than 5MB");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        // Reset results when new image is picked
        setResults(PHOTO_STYLES.map(style => ({ styleId: style.id, status: 'idle' })));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerGeneration = useCallback(async (styleId: string, base64: string) => {
    const style = PHOTO_STYLES.find(s => s.id === styleId);
    if (!style) return;

    setResults(prev => prev.map(r => 
      r.styleId === styleId ? { ...r, status: 'loading', errorMessage: undefined } : r
    ));

    try {
      const generatedImageBase64 = await generateStyledPhoto(base64, style.prompt);
      setResults(prev => prev.map(r => 
        r.styleId === styleId ? { ...r, status: 'success', imageUrl: generatedImageBase64 } : r
      ));
    } catch (err: any) {
      setResults(prev => prev.map(r => 
        r.styleId === styleId ? { ...r, status: 'error', errorMessage: 'Failed to generate image.' } : r
      ));
    }
  }, []);

  const handleGenerateAll = async () => {
    if (!selectedImage) return;

    setIsGlobalLoading(true);
    
    // We can fire them all at once, or sequentially. 
    // Firing all at once might hit rate limits depending on the API tier, 
    // but for UX, parallel is better. Let's do parallel but handle individual state.
    const promises = PHOTO_STYLES.map(style => triggerGeneration(style.id, selectedImage));
    
    await Promise.allSettled(promises);
    setIsGlobalLoading(false);
  };

  const handleRetrySingle = (styleId: string) => {
    if (selectedImage) {
      triggerGeneration(styleId, selectedImage);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setResults(PHOTO_STYLES.map(style => ({ styleId: style.id, status: 'idle' })));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white pb-20">
      {/* Navbar */}
      <nav className="border-b border-gray-700 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-sm">
                AI
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                Nano Studio
              </h1>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Professional AI Portraits
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Upload one photo, get 6 distinct professional styles instantly. Powered by Gemini Nano Banana (Flash Image).
          </p>
        </div>

        {/* Upload Section */}
        <div className="max-w-2xl mx-auto mb-16 bg-slate-800/50 rounded-2xl p-1 border border-gray-700 shadow-2xl">
          {!selectedImage ? (
            <div 
              className="border-2 border-dashed border-gray-600 hover:border-indigo-500 rounded-xl p-12 text-center cursor-pointer transition-all bg-slate-800 hover:bg-slate-750 group"
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/png, image/jpeg, image/webp"
              />
              <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Upload your photo</h3>
              <p className="text-gray-400 text-sm">PNG, JPG up to 5MB</p>
            </div>
          ) : (
            <div className="relative p-6">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="relative w-48 h-48 rounded-lg overflow-hidden border-2 border-indigo-500 shadow-lg shrink-0">
                  <img src={selectedImage} alt="Original" className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-xs text-center py-1 font-medium">Original</div>
                </div>
                
                <div className="flex-1 flex flex-col items-center md:items-start gap-4 w-full">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">Ready to Generate</h3>
                    <p className="text-gray-400 text-sm">We will generate 6 different styles based on this photo.</p>
                  </div>
                  
                  <div className="flex gap-3 w-full md:w-auto">
                    <Button 
                      onClick={handleGenerateAll} 
                      isLoading={isGlobalLoading}
                      disabled={isGlobalLoading}
                      className="flex-1 md:flex-none w-full md:w-auto"
                    >
                      Generate 6 Photos
                    </Button>
                    <Button 
                      onClick={handleClear} 
                      variant="secondary"
                      disabled={isGlobalLoading}
                    >
                      Reset
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Grid */}
        {selectedImage && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
            {PHOTO_STYLES.map((style) => {
              const result = results.find(r => r.styleId === style.id);
              if (!result) return null;
              return (
                <PhotoCard 
                  key={style.id}
                  styleData={style}
                  result={result}
                  onRetry={handleRetrySingle}
                />
              );
            })}
          </div>
        )}

      </main>
    </div>
  );
};

export default App;