
import React, { useState } from 'react';
import { AudioOption, AudioSettings } from '../types';
import { MOCK_BGM, MOCK_VOICES, PRIMARY_COLOR } from '../constants';

interface AudioSelectorProps {
  settings: AudioSettings;
  onChange: (settings: AudioSettings) => void;
  onOpenDrawer: (type: 'bgm' | 'voice') => void;
}

const AudioSelector: React.FC<AudioSelectorProps> = ({ settings, onChange, onOpenDrawer }) => {
  const [showBgmVol, setShowBgmVol] = useState(false);
  const [showVoiceVol, setShowVoiceVol] = useState(false);

  const currentBgm = MOCK_BGM.find(b => b.id === settings.bgmId) || MOCK_BGM[0];
  const currentVoice = MOCK_VOICES.find(v => v.id === settings.voiceId) || MOCK_VOICES[0];

  const handleLocalUpload = (e: React.MouseEvent) => {
    e.stopPropagation();
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'audio/*';
    input.onchange = (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        alert(`已选择本地文件: ${file.name} (此处仅演示)`);
      }
    };
    input.click();
  };

  const VolumeSlider = ({ value, onChangeVol, onClose }: { value: number, onChangeVol: (v: number) => void, onClose: () => void }) => (
    <div className="absolute right-0 bottom-full mb-3 w-12 h-40 py-6 px-2 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 animate-in fade-in slide-in-from-bottom-2 flex flex-col items-center gap-4">
      <div className="flex flex-col items-center gap-1 shrink-0">
        <span className="text-[9px] font-bold text-gray-400 leading-none">{Math.round(value * 100)}%</span>
        <button onClick={onClose} className="text-gray-300 hover:text-gray-600"><i className="fa-solid fa-xmark text-[10px]"></i></button>
      </div>
      <div className="flex-1 w-1 relative flex items-center justify-center">
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={value} 
          onChange={(e) => onChangeVol(parseFloat(e.target.value))}
          className="absolute appearance-none bg-gray-100 rounded-lg cursor-pointer accent-[#3B5BFF] w-28 -rotate-90"
          style={{ transformOrigin: 'center center' }}
        />
      </div>
      <i className={`fa-solid ${value === 0 ? 'fa-volume-xmark' : 'fa-volume-high'} text-gray-300 text-xs`}></i>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Background Music Card */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between mb-0.5">
          <label className="text-[12px] font-bold text-gray-500 ml-1">背景音乐</label>
          <button 
            onClick={handleLocalUpload}
            className="text-[11px] font-medium hover:underline transition-all"
            style={{ color: PRIMARY_COLOR }}
          >
            本地上传
          </button>
        </div>
        <div className="relative group">
          <div 
            onClick={() => onOpenDrawer('bgm')}
            className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl border border-gray-100 cursor-pointer hover:bg-white hover:border-[#3B5BFF] transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-sm text-gray-300 group-hover:text-[#3B5BFF] transition-colors">
                <i className="fa-solid fa-music"></i>
              </div>
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-gray-800 truncate">{currentBgm.name}</div>
                <div className="text-[11px] text-gray-400 truncate">点击选择配乐</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={(e) => { e.stopPropagation(); setShowBgmVol(!showBgmVol); setShowVoiceVol(false); }}
                className={`w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-50 transition-colors ${showBgmVol ? 'text-[#3B5BFF] bg-blue-50' : 'text-gray-300'}`}
              >
                <i className={`fa-solid ${settings.bgmVolume === 0 ? 'fa-volume-xmark' : 'fa-volume-high'}`}></i>
              </button>
              <i className="fa-solid fa-chevron-right text-gray-200 text-[10px]"></i>
            </div>
          </div>
          {showBgmVol && <VolumeSlider value={settings.bgmVolume} onChangeVol={(v) => onChange({ ...settings, bgmVolume: v })} onClose={() => setShowBgmVol(false)} />}
        </div>
      </div>

      {/* Voiceover Card */}
      <div className="space-y-1.5">
        <label className="text-[12px] font-bold text-gray-500 ml-1">口播音色</label>
        <div className="relative group">
          <div 
            onClick={() => onOpenDrawer('voice')}
            className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl border border-gray-100 cursor-pointer hover:bg-white hover:border-[#3B5BFF] transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden shadow-sm border border-white">
                <img src={currentVoice.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=random'} className="w-full h-full object-cover" alt="Voice" />
              </div>
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-gray-800 truncate">{currentVoice.name}</div>
                <div className="text-[11px] text-gray-400 truncate">点击选择音色</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={(e) => { e.stopPropagation(); setShowVoiceVol(!showVoiceVol); setShowBgmVol(false); }}
                className={`w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-50 transition-colors ${showVoiceVol ? 'text-[#3B5BFF] bg-blue-50' : 'text-gray-300'}`}
              >
                <i className={`fa-solid ${settings.voiceVolume === 0 ? 'fa-volume-xmark' : 'fa-volume-high'}`}></i>
              </button>
              <i className="fa-solid fa-chevron-right text-gray-200 text-[10px]"></i>
            </div>
          </div>
          {showVoiceVol && <VolumeSlider value={settings.voiceVolume} onChangeVol={(v) => onChange({ ...settings, voiceVolume: v })} onClose={() => setShowVoiceVol(false)} />}
        </div>
      </div>
    </div>
  );
};

export default AudioSelector;
