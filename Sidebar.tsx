
import React, { useState } from 'react';
import { BookInfo, VideoMaterial, AudioSettings, StickerConfig } from './types';
import MaterialGrid from './components/MaterialGrid';
import CopywritingArea from './components/CopywritingArea';
import AudioSelector from './components/AudioSelector';
import StickerSelector from './components/StickerSelector';
import StickerLibraryModal from './components/StickerLibraryModal';
import AudioLibraryDrawer from './components/AudioLibraryDrawer';
import { PRIMARY_COLOR, TEXT_TITLE_COLOR } from './constants';

interface SidebarProps {
  bookInfo: BookInfo | null;
  onOpenBookModal: () => void;
  onDemoAction: (action: 'fill' | 'clear') => void;
  materials: VideoMaterial[];
  onMaterialsChange: (mats: VideoMaterial[]) => void;
  copyText: string;
  onCopyTextChange: (text: string) => void;
  totalMaterialDuration: number;
  textDuration: number;
  audioSettings: AudioSettings;
  onAudioSettingsChange: (settings: AudioSettings) => void;
  stickerConfig: StickerConfig;
  onStickerConfigChange: (config: StickerConfig) => void;
  onStartGenerate: () => void;
  isGenerating: boolean;
  isReadonly?: boolean;
  onContinueEdit?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  bookInfo, 
  onOpenBookModal, 
  onDemoAction,
  materials,
  onMaterialsChange,
  copyText,
  onCopyTextChange,
  totalMaterialDuration,
  textDuration,
  audioSettings,
  onAudioSettingsChange,
  stickerConfig,
  onStickerConfigChange,
  onStartGenerate,
  isGenerating,
  isReadonly = false,
  onContinueEdit
}) => {
  const [drawerType, setDrawerType] = useState<'bgm' | 'voice' | null>(null);
  const [isStickerModalOpen, setIsStickerModalOpen] = useState(false);

  const isMatch = Math.abs(textDuration - totalMaterialDuration) < 2;
  const canGenerate = materials.length > 0 && copyText.length > 0 && isMatch;
  const weakLinearBtnClass = "w-full h-[40px] px-4 rounded-[8px] bg-[#F1F4FF] border border-[#A5B4FF] text-[#3B5BFF] text-[13px] font-medium transition-all hover:bg-[#E8ECFF] hover:border-[#899DFF] flex items-center justify-center gap-2 active:scale-[0.98]";

  return (
    <div className="relative flex h-full">
      <aside className={`w-[400px] border-r border-gray-100 flex flex-col bg-white overflow-hidden shadow-sm z-10 transition-opacity duration-300 ${isReadonly ? 'opacity-80' : 'opacity-100'}`}>
        {/* Readonly Banner */}
        {isReadonly && (
          <div className="bg-blue-50 border-b border-blue-100 px-5 py-3 flex items-center justify-between sticky top-0 z-30 animate-in slide-in-from-top duration-300">
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-eye text-blue-500 text-xs"></i>
              <span className="text-[12px] font-medium text-blue-700">查看历史记录模式</span>
            </div>
            <button 
              onClick={onContinueEdit}
              className="text-[12px] font-bold text-white bg-blue-500 px-3 py-1 rounded-md hover:bg-blue-600 transition-all"
            >
              继续编辑
            </button>
          </div>
        )}

        <div className={`flex-1 overflow-y-auto px-5 py-6 space-y-8 pb-32 ${isReadonly ? 'pointer-events-none select-none' : ''}`}>
          {/* 图书信息 */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[16px] font-bold" style={{ color: TEXT_TITLE_COLOR }}>图书信息</h2>
              <button onClick={() => onDemoAction(bookInfo ? 'clear' : 'fill')} className="text-gray-400 text-[13px] hover:text-[#3B5BFF]">
                {bookInfo ? '清空' : '示例'}
              </button>
            </div>
            {bookInfo ? (
              <div className="bg-[#F8FAFF] border border-[#EDF2FF] rounded-[16px] p-5 shadow-sm">
                <div className="flex items-baseline gap-2 mb-2 min-w-0">
                  <span className="font-bold text-[#1F2937] text-[15px] truncate max-w-[70%]">{bookInfo.title}</span>
                  <span className="text-[12px] text-gray-400 truncate flex-1">{bookInfo.author}</span>
                </div>
                <div className="text-[12px] text-gray-500 mb-4 leading-relaxed h-[36px] overflow-hidden">
                  {bookInfo.description}
                </div>
                <button onClick={onOpenBookModal} className={weakLinearBtnClass}>
                  <i className="fa-regular fa-pen-to-square text-[12px]"></i>修改图书信息
                </button>
              </div>
            ) : (
              <div className="border border-dashed border-gray-200 rounded-[16px] p-8 flex flex-col items-center justify-center bg-gray-50/20">
                <i className="fa-solid fa-book-open text-gray-200 text-3xl mb-3"></i>
                <button onClick={onOpenBookModal} className={weakLinearBtnClass}>
                  <i className="fa-solid fa-plus text-[12px]"></i>填写图书信息
                </button>
              </div>
            )}
          </section>

          {/* 素材与文案 */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-[16px] font-bold" style={{ color: TEXT_TITLE_COLOR }}>素材与文案</h2>
              <div className="relative group/tip">
                <i className="fa-solid fa-circle-info text-gray-300 text-[14px] cursor-help hover:text-blue-500 transition-colors"></i>
                <div className="absolute left-0 bottom-full mb-2 w-[280px] p-3 bg-gray-900/90 backdrop-blur-md text-white text-[12px] leading-relaxed rounded-xl shadow-2xl opacity-0 group-hover/tip:opacity-100 pointer-events-none transition-all duration-300 z-50">
                  素材和文案的智能匹配规则：系统会固定视频总时长，素材不循环播放。建议使用 AI 优化文案长度，让口播节奏与画面时长自然匹配。
                  <div className="absolute top-full left-1.5 -translate-y-px border-8 border-transparent border-t-gray-900/90"></div>
                </div>
              </div>
              <div className="flex-1"></div>
              {materials.length > 0 && <button onClick={() => onMaterialsChange([])} className="text-gray-400 text-[13px] hover:text-red-400">清空</button>}
            </div>
            <MaterialGrid materials={materials} onChange={onMaterialsChange} />
            <div className="mt-6">
              <h3 className="text-[14px] font-bold text-gray-700 mb-3 ml-1">口播文案</h3>
              <CopywritingArea 
                text={copyText} onChange={onCopyTextChange}
                materialDuration={totalMaterialDuration} textDuration={textDuration}
                bookInfo={bookInfo} onOpenBookModal={onOpenBookModal}
              />
            </div>
          </section>

          {/* 视频贴片 */}
          <section>
            <StickerSelector 
              config={stickerConfig} 
              onSelect={onStickerConfigChange}
              onOpenModal={() => setIsStickerModalOpen(true)}
            />
          </section>

          {/* 背景音与音色 */}
          <section>
            <h2 className="text-[16px] font-bold mb-4" style={{ color: TEXT_TITLE_COLOR }}>背景音与音色</h2>
            <AudioSelector 
              settings={audioSettings} 
              onChange={onAudioSettingsChange}
              onOpenDrawer={(type) => setDrawerType(type)}
            />
          </section>
        </div>

        <div className={`p-5 border-t border-gray-100 bg-white sticky bottom-0 z-20 ${isReadonly ? 'hidden' : ''}`}>
          <button 
            onClick={onStartGenerate}
            disabled={isGenerating || !canGenerate}
            className={`w-full h-[40px] rounded-[4px] text-white font-normal text-[14px] transition-all flex items-center justify-center gap-2 ${
              isGenerating || !canGenerate ? 'bg-gray-300 cursor-not-allowed shadow-none' : 'bg-[#3B5BFF] hover:bg-[#2A48E6] shadow-sm'
            }`}
          >
            {isGenerating ? '正在合成视频...' : '开始合成视频'}
          </button>
        </div>
      </aside>

      {/* Library Drawer */}
      {drawerType && (
        <AudioLibraryDrawer 
          isOpen={!!drawerType}
          type={drawerType}
          onClose={() => setDrawerType(null)}
          selectedId={drawerType === 'bgm' ? audioSettings.bgmId : audioSettings.voiceId}
          onSelect={(opt) => {
            if (drawerType === 'bgm') onAudioSettingsChange({ ...audioSettings, bgmId: opt.id });
            else onAudioSettingsChange({ ...audioSettings, voiceId: opt.id });
          }}
        />
      )}

      {/* Sticker Library */}
      <StickerLibraryModal 
        isOpen={isStickerModalOpen}
        onClose={() => setIsStickerModalOpen(false)}
        onSelect={onStickerConfigChange}
        currentConfig={stickerConfig}
      />
    </div>
  );
};

export default Sidebar;
