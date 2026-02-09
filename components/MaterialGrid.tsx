
import React, { useState } from 'react';
import { VideoMaterial } from '../types';
import { MOCK_MATERIALS } from '../constants';

interface MaterialGridProps {
  materials: VideoMaterial[];
  onChange: (materials: VideoMaterial[]) => void;
}

const MaterialGrid: React.FC<MaterialGridProps> = ({ materials, onChange }) => {
  const [playingMaterial, setPlayingMaterial] = useState<VideoMaterial | null>(null);

  const handleUploadClick = () => {
    // Quickly simulate uploading materials if none exist, otherwise open picker
    if (materials.length === 0) {
      onChange(MOCK_MATERIALS);
    } else {
      const input = document.createElement('input');
      input.type = 'file';
      input.multiple = true;
      input.accept = 'video/*';
      input.onchange = (e) => {
        const files = (e.target as HTMLInputElement).files;
        if (files) {
          const newMats: VideoMaterial[] = Array.from(files).map((f) => {
            const url = URL.createObjectURL(f);
            return {
              id: Math.random().toString(),
              thumbnail: url,
              url: url,
              duration: 5,
            };
          });
          onChange([...materials, ...newMats]);
        }
      };
      input.click();
    }
  };

  const removeMaterial = (id: string) => {
    onChange(materials.filter(m => m.id !== id));
  };

  const handlePlay = (mat: VideoMaterial) => {
    setPlayingMaterial(mat);
  };

  return (
    <div className="space-y-4">
      {/* Full-width Upload Box with Detailed Instructions - Hidden when materials exist */}
      {materials.length === 0 && (
        <div 
          onClick={handleUploadClick}
          className="w-full border border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center bg-gray-50/50 cursor-pointer hover:border-[#899DFF] hover:bg-[#F0F2FF]/40 transition-all group overflow-hidden py-6 px-4 animate-in fade-in slide-in-from-top-2"
        >
          <div className="flex flex-col items-center justify-center text-center">
            <i className="fa-solid fa-cloud-arrow-up text-gray-300 group-hover:text-[#3B5BFF] text-2xl mb-3 transition-colors"></i>
            <span className="text-[14px] text-gray-700 group-hover:text-[#3B5BFF] transition-colors font-bold mb-2">上传素材</span>
            
            <div className="text-[12px] text-gray-400 space-y-1 leading-relaxed">
              <p>为保证生成质量，建议上传 ≥10 个素材</p>
              <p>素材总时长：10 秒 – 10 分钟</p>
              <p>单个素材 ≤10 秒，≤50MB，<a href="#" className="text-[#3B5BFF] hover:underline" onClick={(e) => e.stopPropagation()}>查看拍摄指导</a></p>
            </div>
          </div>
        </div>
      )}

      {/* Materials List Grid */}
      {materials.length > 0 && (
        <div className="grid grid-cols-5 gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
          {/* Small upload placeholder as first item when materials exist */}
          <div 
            onClick={handleUploadClick}
            className="aspect-square rounded-lg border border-dashed border-gray-200 flex items-center justify-center bg-gray-50/30 cursor-pointer hover:border-[#3B5BFF] hover:text-[#3B5BFF] text-gray-300 transition-all"
          >
            <i className="fa-solid fa-plus"></i>
          </div>

          {materials.map((mat) => (
            <div key={mat.id} className="relative aspect-square group rounded-lg overflow-hidden bg-gray-100 border border-gray-50 shadow-sm">
              <img 
                src={mat.thumbnail} 
                alt="material thumbnail" 
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-300" 
              />
              <div className="absolute top-1 right-1 text-[9px] text-white bg-black/50 px-1 rounded-sm backdrop-blur-[2px] font-mono">
                {mat.duration}s
              </div>
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button 
                  onClick={() => handlePlay(mat)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white transition-all scale-75 group-hover:scale-100"
                >
                  <i className="fa-solid fa-play text-xs"></i>
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); removeMaterial(mat.id); }}
                  className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center rounded-md bg-white/10 hover:bg-red-500 backdrop-blur-sm text-white transition-all opacity-0 group-hover:opacity-100"
                >
                  <i className="fa-solid fa-trash-can text-[10px]"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full-screen Material Player Modal */}
      {playingMaterial && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setPlayingMaterial(null)}></div>
          <div className="relative w-full max-w-lg aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 border-4 border-white/10">
            <video 
              src={playingMaterial.url || playingMaterial.thumbnail} 
              className="w-full h-full object-contain"
              controls
              autoPlay
            />
            <button 
              onClick={() => setPlayingMaterial(null)}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors backdrop-blur-sm"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaterialGrid;
