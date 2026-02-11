
import React from 'react';
import { Sticker } from '../types';

interface PreviewAreaProps {
  isGenerating: boolean;
  videoUrl: string | null;
  sticker?: Sticker | null;
  onOpenHistory: () => void;
}

const PreviewArea: React.FC<PreviewAreaProps> = ({ isGenerating, videoUrl, sticker, onOpenHistory }) => {
  if (isGenerating) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-50/50">
        <div className="relative w-48 h-48 mb-8">
           <div className="absolute inset-0 rounded-full border-4 border-blue-100"></div>
           <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 animate-spin"></div>
           <div className="absolute inset-4 rounded-full overflow-hidden flex items-center justify-center bg-white shadow-inner">
              <i className="fa-solid fa-film text-blue-500 text-4xl opacity-20"></i>
           </div>
        </div>
        <div className="text-center space-y-2 animate-pulse">
           <h3 className="text-lg font-bold text-gray-700">正在唤醒 AI 导演...</h3>
           <p className="text-sm text-gray-400">正在为您匹配素材与音色，请稍候</p>
        </div>
        
        <div className="mt-12 flex gap-4">
           {['智能匹配时长', 'AI 渲染画质', '音频重采样'].map((tip, i) => (
             <div key={i} className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-xs text-gray-500 border border-gray-100">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping"></div>
                {tip}
             </div>
           ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-12 bg-gray-100 overflow-hidden relative">
      {/* History Button - Always Visible as specified */}
      <button 
        onClick={onOpenHistory}
        className="absolute top-6 right-6 z-30 h-10 px-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:border-blue-400 transition-all flex items-center gap-2 text-[13px] font-medium text-gray-600 active:scale-95"
      >
        <i className="fa-solid fa-clock-rotate-left text-blue-500"></i>
        历史记录
      </button>

      {(!videoUrl && !sticker) ? (
        <div className="h-full flex items-center justify-center">
          <div className="text-gray-400 text-[14px] font-normal animate-in fade-in duration-500 text-center">
            请配置生成视频所需信息
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center w-full max-w-4xl">
          <div className={`relative bg-black overflow-hidden transition-all duration-500 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] ${
            sticker 
              ? (sticker.ratio === '3:4' 
                  ? 'w-full max-w-[500px] aspect-[3/4] rounded-[40px] border-[8px] border-white' 
                  : 'w-full max-w-[380px] aspect-[9/16] rounded-[40px] border-[8px] border-white')
              : 'w-full max-w-[640px] aspect-[16/9] rounded-2xl border border-gray-200 bg-gray-900'
          }`}>
            {videoUrl ? (
              <video 
                src={videoUrl} 
                controls 
                autoPlay
                loop
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-800/40">
                <i className={`fa-solid fa-clapperboard opacity-20 mb-4 ${sticker ? 'text-4xl' : 'text-3xl'}`}></i>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">
                  {sticker ? 'Mobile Preview' : 'Standard Preview'}
                </span>
              </div>
            )}

            {sticker && (
              <div className="absolute inset-0 pointer-events-none z-10 animate-in fade-in duration-700">
                <img 
                  src={sticker.previewUrl} 
                  className="w-full h-full object-cover opacity-95" 
                  alt="Sticker Overlay" 
                />
              </div>
            )}
          </div>

          {/* Download Button below video - Only visible when video exists */}
          {videoUrl && (
            <div className="mt-8 w-full flex justify-center animate-in slide-in-from-bottom duration-500">
              <button className="h-[48px] px-12 bg-[#3B5BFF] hover:bg-[#2A48E6] text-white rounded-full font-bold text-[15px] shadow-xl shadow-blue-500/20 flex items-center gap-3 active:scale-95 transition-all">
                <i className="fa-solid fa-download"></i>
                立即下载成片
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PreviewArea;
