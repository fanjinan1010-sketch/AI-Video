
import React, { useState } from 'react';
import { AudioOption } from '../types';
import { MOCK_BGM, MOCK_VOICES, PRIMARY_COLOR } from '../constants';

interface AudioLibraryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'bgm' | 'voice';
  onSelect: (option: AudioOption) => void;
  selectedId: string;
}

const AudioLibraryDrawer: React.FC<AudioLibraryDrawerProps> = ({ isOpen, onClose, type, onSelect, selectedId }) => {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [progress, setProgress] = useState(15); // Mock progress percentage

  const categories = type === 'bgm' 
    ? ['全部', '轻柔', '欢快', '舒缓', '古风', '节奏感', '爵士', '时尚', '高雅']
    : ['全部', '男生', '女生', '童声', '其他'];

  const options = type === 'bgm' ? MOCK_BGM : MOCK_VOICES;
  const filteredOptions = activeCategory === '全部' 
    ? options 
    : options.filter(o => o.category === activeCategory);

  if (!isOpen) return null;

  return (
    <div className="absolute left-[400px] top-0 bottom-0 z-40 flex animate-in slide-in-from-left duration-300 pointer-events-none">
      <div className="relative w-[440px] h-full bg-white shadow-2xl flex flex-col border-r border-gray-100 pointer-events-auto">
        {/* Header */}
        <div className="p-6 flex items-center justify-between border-b border-gray-50 shrink-0">
          <h2 className="text-[18px] font-bold text-gray-800">
            {type === 'bgm' ? '背景音乐' : '口播音色'}
          </h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 transition-colors">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Categories - Wrapped instead of scrollable */}
        <div className="px-6 py-4 flex flex-wrap gap-2 shrink-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all ${
                activeCategory === cat ? 'bg-[#F1F4FF] text-[#3B5BFF]' : 'bg-gray-50 text-gray-400 hover:text-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* List Area */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {type === 'bgm' ? (
            // BGM LIST
            filteredOptions.map(option => (
              <div 
                key={option.id}
                onClick={() => {
                  onSelect(option);
                  setPlayingId(playingId === option.id ? null : option.id);
                }}
                className={`group p-4 bg-gray-50/50 rounded-xl border-2 transition-all cursor-pointer hover:bg-white hover:shadow-md ${
                  selectedId === option.id ? 'border-[#3B5BFF]' : 'border-transparent'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm text-[#3B5BFF]">
                    <i className={`fa-solid ${playingId === option.id ? 'fa-circle-stop scale-110' : 'fa-music'} transition-all`}></i>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[14px] font-bold text-gray-800 truncate">{option.name}</span>
                      <span className="text-[11px] text-gray-300">00:03/{option.duration}</span>
                    </div>
                    {/* Draggable Progress Bar Mockup */}
                    <div className="relative w-full group/bar">
                      <input 
                        type="range"
                        min="0"
                        max="100"
                        value={selectedId === option.id ? progress : 0}
                        onChange={(e) => {
                          e.stopPropagation();
                          if(selectedId === option.id) setProgress(parseInt(e.target.value));
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className={`w-full h-1 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#3B5BFF] transition-all ${selectedId !== option.id && 'opacity-30 pointer-events-none'}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            // VOICE LIST
            filteredOptions.map(option => (
              <div 
                key={option.id}
                onClick={() => {
                  onSelect(option);
                  setPlayingId(playingId === option.id ? null : option.id);
                }}
                className={`group p-4 bg-white rounded-xl border-2 transition-all cursor-pointer hover:shadow-md ${
                  selectedId === option.id ? 'border-[#3B5BFF]' : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 relative group-hover:brightness-95 transition-all">
                    <img src={option.avatar} className="w-full h-full object-cover" alt={option.name} />
                    {playingId === option.id && (
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center text-white">
                        <i className="fa-solid fa-circle-stop text-lg animate-pulse"></i>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[14px] font-bold text-gray-800">{option.name}</span>
                      <i className={`fa-solid ${option.gender === 'female' ? 'fa-venus text-pink-400' : 'fa-mars text-blue-400'} text-[10px]`}></i>
                    </div>
                    <div className="text-[11px] text-gray-400 truncate">{option.description}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-50 flex gap-3 shrink-0">
          <button onClick={onClose} className="flex-1 h-11 rounded-md text-gray-500 font-medium hover:bg-gray-100 transition-all text-[14px]">取消</button>
          <button onClick={onClose} className="flex-1 h-11 bg-[#3B5BFF] text-white rounded-md font-bold transition-all text-[14px] hover:bg-blue-700 active:scale-[0.98]">确定</button>
        </div>
      </div>
    </div>
  );
};

export default AudioLibraryDrawer;
