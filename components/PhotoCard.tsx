import React from 'react';
import { GeneratedImage, PhotoStyle } from '../types';

interface PhotoCardProps {
  styleData: PhotoStyle;
  result: GeneratedImage;
  onRetry: (styleId: string) => void;
}

export const PhotoCard: React.FC<PhotoCardProps> = ({ styleData, result, onRetry }) => {
  const handleDownload = () => {
    if (result.imageUrl) {
      const link = document.createElement('a');
      link.href = result.imageUrl;
      link.download = `photo-${styleData.id}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 shadow-xl flex flex-col h-full group">
      {/* Header */}
      <div className="p-4 border-b border-gray-700 bg-gray-800/50">
        <h3 className="text-lg font-semibold text-white">{styleData.name}</h3>
        <p className="text-xs text-gray-400 mt-1 truncate">{styleData.description}</p>
      </div>

      {/* Image Area */}
      <div className="relative flex-grow min-h-[300px] bg-gray-900 flex items-center justify-center">
        {result.status === 'idle' && (
          <div className="text-gray-500 text-sm flex flex-col items-center">
            <span className="mb-2">📷</span>
            Waiting to generate...
          </div>
        )}

        {result.status === 'loading' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/80 backdrop-blur-sm z-10">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-indigo-400 text-sm font-medium animate-pulse">Creating masterpiece...</p>
          </div>
        )}

        {result.status === 'error' && (
          <div className="text-center p-6">
            <p className="text-red-400 mb-4 text-sm">{result.errorMessage || "Generation failed"}</p>
            <button 
              onClick={() => onRetry(styleData.id)}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {result.status === 'success' && result.imageUrl && (
          <div className="relative w-full h-full group-hover:scale-[1.02] transition-transform duration-500">
            <img 
              src={result.imageUrl} 
              alt={styleData.name} 
              className="w-full h-full object-cover"
            />
             {/* Overlay Actions */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
              <button
                onClick={handleDownload}
                className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full transition-all hover:scale-110"
                title="Download"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
              <button
                 onClick={() => window.open(result.imageUrl, '_blank')}
                 className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full transition-all hover:scale-110"
                 title="View Fullscreen"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};