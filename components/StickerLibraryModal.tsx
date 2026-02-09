
import React, { useState } from 'react';
import { Sticker, StickerConfig } from '../types';
import { MOCK_STICKERS, FONT_OPTIONS } from '../constants';

interface StickerLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (config: StickerConfig) => void;
  currentConfig: StickerConfig;
}

const StickerLibraryModal: React.FC<StickerLibraryModalProps> = ({ isOpen, onClose, onSelect, currentConfig }) => {
  const [activeTab, setActiveTab] = useState<'ALL' | '3:4' | '9:16'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewSticker, setPreviewSticker] = useState<Sticker | null>(
    MOCK_STICKERS.find(s => s.id === currentConfig.stickerId) || MOCK_STICKERS[0]
  );
  const [localConfig, setLocalConfig] = useState<StickerConfig>(currentConfig);

  const filteredStickers = MOCK_STICKERS.filter(s => {
    const matchRatio = activeTab === 'ALL' || s.ratio === activeTab;
    const matchSearch = s.name.includes(searchQuery);
    return matchRatio && matchSearch;
  });

  const handleApply = () => {
    if (previewSticker) {
      onSelect({ ...localConfig, stickerId: previewSticker.id });
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-[1100px] h-[780px] rounded-[32px] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-6">
            <h2 className="text-xl font-bold text-gray-800">贴片素材库</h2>
            <div className="flex items-center gap-4">
              <div className="flex bg-gray-100 p-1 rounded-lg">
                {(['ALL', '3:4', '9:16'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-5 py-1.5 rounded-md text-[13px] font-medium transition-all ${
                      activeTab === tab ? 'bg-white shadow-sm text-[#3B5BFF]' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {tab === 'ALL' ? '全部比例' : tab}
                  </button>
                ))}
              </div>
              {/* Search Box positioned to the right of ratio tabs */}
              <div className="relative">
                <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-xs"></i>
                <input 
                  type="text" 
                  placeholder="搜索贴片名称..."
                  className="w-48 pl-8 pr-4 py-1.5 bg-gray-50 border border-gray-100 rounded-lg text-xs outline-none focus:border-[#3B5BFF] transition-all"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400">
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* List Area */}
          <div className="flex-1 overflow-y-auto p-6 border-r border-gray-100 bg-gray-50/40">
            <div className="grid grid-cols-4 gap-4">
              {filteredStickers.map(sticker => (
                <div 
                  key={sticker.id}
                  onClick={() => setPreviewSticker(sticker)}
                  className={`group relative bg-white rounded-2xl p-2.5 border-2 transition-all cursor-pointer flex flex-col shadow-sm hover:shadow-md ${
                    previewSticker?.id === sticker.id ? 'border-[#3B5BFF]' : 'border-transparent hover:border-gray-200'
                  }`}
                >
                  <div className="w-full aspect-[3/4] relative overflow-hidden rounded-xl bg-gray-100/50 flex items-center justify-center p-1 shadow-inner">
                    <img 
                      src={sticker.templateUrl} 
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-sm" 
                      alt={sticker.name} 
                    />
                  </div>
                  <div className="mt-3 px-1 flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[12px] font-bold text-gray-800 truncate pr-1">{sticker.name}</span>
                      <span className="shrink-0 px-1.5 py-0.5 bg-[#EEF2FF] text-[#3B5BFF] text-[9px] font-bold rounded uppercase">
                         {sticker.ratio}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Preview & Config Area - No Scrollbar */}
          <div className="w-[420px] shrink-0 flex flex-col bg-white overflow-hidden">
            <div className="flex-1 p-8 space-y-6 flex flex-col overflow-hidden">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-[16px] font-bold text-gray-800">贴片预览</h3>
                </div>
                {/* Instruction text added as auxiliary text after title */}
                <p className="text-[11px] text-gray-400 leading-normal">
                  视频素材将等比缩放并居中展示，贴片比例决定成片比例。成片时 AI 文案将自动填充。
                </p>
              </div>
              
              {/* Preview Image Area - Enlarge card and set border radius to 8px */}
              <div className="flex-1 flex items-center justify-center bg-gray-50/50 rounded-2xl p-4 overflow-hidden">
                 <div className={`relative shadow-2xl rounded-[8px] border-[1px] border-gray-100 overflow-hidden bg-black ring-1 ring-gray-100 transition-all duration-500 ${
                   previewSticker?.ratio === '3:4' ? 'h-full max-h-[380px] aspect-[3/4]' : 'h-full max-h-[440px] aspect-[9/16]'
                 }`}>
                    <img src={previewSticker?.previewUrl} className="w-full h-full object-cover" alt="Preview" />
                    {/* Simulated Text Areas */}
                    <div className="absolute inset-0 flex flex-col items-center pointer-events-none p-6 text-center">
                       <div className="w-full h-12 flex items-center justify-center text-white font-bold leading-tight" style={{ fontFamily: localConfig.mainTitleFont }}>
                          <span className="bg-black/60 px-2 py-1 rounded-sm text-sm">主标题预览文本</span>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Font Settings - Left/Right layout */}
              <div className="space-y-3 shrink-0">
                <div className="flex items-center gap-4">
                  <label className="text-[13px] font-medium text-gray-500 w-20 shrink-0">主标题字体</label>
                  <select 
                    className="flex-1 h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-[13px] outline-none focus:border-[#3B5BFF] cursor-pointer hover:bg-white transition-all"
                    value={localConfig.mainTitleFont}
                    onChange={e => setLocalConfig({...localConfig, mainTitleFont: e.target.value})}
                  >
                    {FONT_OPTIONS.map(f => <option key={f.value} value={f.value}>{f.name}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-4">
                  <label className="text-[13px] font-medium text-gray-500 w-20 shrink-0">副标题字体</label>
                  <select 
                    className="flex-1 h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-[13px] outline-none focus:border-[#3B5BFF] cursor-pointer hover:bg-white transition-all"
                    value={localConfig.subTitleFont}
                    onChange={e => setLocalConfig({...localConfig, subTitleFont: e.target.value})}
                  >
                    {FONT_OPTIONS.map(f => <option key={f.value} value={f.value}>{f.name}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-4">
                  <label className="text-[13px] font-medium text-gray-500 w-20 shrink-0">字幕字体</label>
                  <select 
                    className="flex-1 h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-[13px] outline-none focus:border-[#3B5BFF] cursor-pointer hover:bg-white transition-all"
                    value={localConfig.captionFont}
                    onChange={e => setLocalConfig({...localConfig, captionFont: e.target.value})}
                  >
                    {FONT_OPTIONS.map(f => <option key={f.value} value={f.value}>{f.name}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex gap-3 shrink-0">
              <button onClick={onClose} className="flex-1 h-11 rounded-xl text-gray-500 font-medium hover:bg-gray-50 transition-all text-sm">取消</button>
              <button 
                onClick={handleApply}
                className="flex-[2] h-11 bg-[#3B5BFF] text-white rounded-xl font-bold hover:shadow-xl hover:shadow-blue-200/50 active:scale-[0.98] transition-all text-sm"
              >
                使用该贴片
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickerLibraryModal;
