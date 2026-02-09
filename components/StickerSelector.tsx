
import React from 'react';
import { MOCK_STICKERS, PRIMARY_COLOR } from '../constants';
import { StickerConfig } from '../types';

interface StickerSelectorProps {
  config: StickerConfig;
  onSelect: (config: StickerConfig) => void;
  onOpenModal: () => void;
}

const StickerSelector: React.FC<StickerSelectorProps> = ({ config, onSelect, onOpenModal }) => {
  const handleAISelect = () => {
    // AI 帮选: Auto-select first 9:16 sticker
    const first916 = MOCK_STICKERS.find(s => s.ratio === '9:16');
    if (first916) {
      onSelect({
        ...config,
        stickerId: first916.id
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-gray-800">视频贴片</h2>
        <button 
          onClick={handleAISelect}
          className="text-[13px] hover:opacity-80 transition-all font-medium"
          style={{ color: PRIMARY_COLOR }}
        >
          AI 帮选
        </button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
        {/* Fixed Thumbnail 1: No Sticker */}
        <div 
          onClick={() => onSelect({ ...config, stickerId: null })}
          className={`relative min-w-[64px] aspect-[9/16] rounded-lg border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
            config.stickerId === null ? 'border-[#3B5BFF] bg-blue-50/30' : 'border-gray-100 bg-gray-50'
          }`}
        >
          <i className={`fa-solid fa-ban text-sm ${config.stickerId === null ? 'text-[#3B5BFF]' : 'text-gray-300'}`}></i>
          <span className={`text-[10px] mt-1 ${config.stickerId === null ? 'text-[#3B5BFF]' : 'text-gray-400'}`}>不使用模板</span>
        </div>

        {/* Fixed Thumbnails 2-5: Always use 9:16 template status image */}
        {Array.from({ length: 4 }).map((_, i) => (
          <div 
            key={i}
            onClick={onOpenModal}
            className={`relative min-w-[64px] aspect-[9/16] rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
              config.stickerId && MOCK_STICKERS.find(s => s.id === config.stickerId)?.ratio === '9:16' && i === 0 
              ? 'border-[#3B5BFF] ring-2 ring-blue-100 ring-offset-1' 
              : 'border-gray-100 hover:border-blue-200'
            }`}
          >
            <img 
              src="https://raw.githubusercontent.com/fanjinan1010-sketch/AI--toolbox/refs/heads/main/9-16%401x-2.jpg" 
              className="w-full h-full object-cover opacity-80" 
              alt="9:16 Template"
            />
            {/* Selection Tick if this logic represents selection of any template */}
            {config.stickerId && i === 0 && (
              <div className="absolute top-1 right-1 w-4 h-4 bg-[#3B5BFF] rounded-full flex items-center justify-center text-white text-[8px] shadow-sm">
                <i className="fa-solid fa-check"></i>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StickerSelector;
