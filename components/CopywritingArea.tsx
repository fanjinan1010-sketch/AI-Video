
import React, { useState, useEffect, useRef } from 'react';
import { BookInfo } from '../types';
import { PRIMARY_COLOR } from '../constants';
import { generateCopywriting, refineCopywriting } from '../services/geminiService';

interface CopywritingAreaProps {
  text: string;
  onChange: (text: string) => void;
  materialDuration: number;
  textDuration: number;
  bookInfo: BookInfo | null;
  onOpenBookModal: () => void;
}

const CopywritingArea: React.FC<CopywritingAreaProps> = ({ 
  text, 
  onChange, 
  materialDuration, 
  textDuration, 
  bookInfo,
  onOpenBookModal
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const [hasGenerated, setHasGenerated] = useState(false);
  const [hasReduced, setHasReduced] = useState(false);
  const [hasExpanded, setHasExpanded] = useState(false);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const targetHeight = isFocused ? Math.max(160, scrollHeight) : 120;
      textareaRef.current.style.height = targetHeight + 'px';
    }
  }, [text, isFocused]);

  const diff = textDuration - materialDuration;
  const isMatch = Math.abs(diff) < 2 && materialDuration > 0;
  const isTooLong = diff >= 2 && materialDuration > 0;
  const isTooShort = diff <= -2 && materialDuration > 0;

  const handleAIGenerate = async () => {
    if (!bookInfo) {
      setErrorMsg("AI基于图书信息创作文案，请先填写图书信息。");
      return;
    }

    if (text.length > 0) {
      const confirmOverwrite = window.confirm("重新生成将覆盖当前文案，是否确认？");
      if (!confirmOverwrite) return;
    }
    
    setErrorMsg(null);
    setIsLoading(true);
    try {
      // Default to 60 seconds if no materials are uploaded yet
      const targetTime = materialDuration > 0 ? materialDuration : 60;
      const generated = await generateCopywriting(bookInfo, targetTime);
      onChange(generated);
      setHasGenerated(true);
      setHasReduced(false);
      setHasExpanded(false);
    } catch (e) {
      setErrorMsg("生成失败，请稍后重试。");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAIRefine = async (mode: 'reduce' | 'expand') => {
    if (!bookInfo) {
      setErrorMsg("AI基于图书信息创作文案，请先填写图书信息。");
      return;
    }
    if (!text) return;

    setIsLoading(true);
    try {
      const refined = await refineCopywriting(text, bookInfo, mode, materialDuration);
      onChange(refined);
      if (mode === 'reduce') setHasReduced(true);
      if (mode === 'expand') setHasExpanded(true);
    } catch (e) {
      setErrorMsg("优化失败。");
    } finally {
      setIsLoading(false);
    }
  };

  let aiButtonLabel = "";
  let aiButtonAction = handleAIGenerate;
  let aiIcon = "fa-wand-magic-sparkles";

  // Logic to determine button text and action
  if (materialDuration > 0 && text.length > 0) {
    if (isTooLong) {
      aiButtonLabel = hasReduced ? "重新缩减" : "AI智能缩减";
      aiButtonAction = () => handleAIRefine('reduce');
      aiIcon = "fa-compress-arrows-alt";
    } else if (isTooShort) {
      aiButtonLabel = hasExpanded ? "重新扩写" : "AI智能扩写";
      aiButtonAction = () => handleAIRefine('expand');
      aiIcon = "fa-expand-arrows-alt";
    } else {
      aiButtonLabel = hasGenerated ? "重新生成" : "AI创作文案";
      aiButtonAction = handleAIGenerate;
      aiIcon = "fa-wand-magic-sparkles";
    }
  } else {
    // Default state when no text exists or no materials uploaded
    aiButtonLabel = hasGenerated ? "重新生成" : "AI创作文案";
    aiButtonAction = handleAIGenerate;
    aiIcon = "fa-wand-magic-sparkles";
  }

  return (
    <div className="space-y-3">
      {/* 错误提示 - 外部显示 */}
      {!bookInfo && errorMsg && errorMsg.includes("填写图书信息") && (
        <div className="flex items-start gap-2 text-[12px] text-red-500 bg-red-50 p-2.5 rounded-lg border border-red-100 animate-in fade-in slide-in-from-top-1">
          <i className="fa-solid fa-circle-info mt-0.5"></i>
          <div className="flex-1 leading-normal">
            AI基于图书信息创作文案，请先
            <button 
              onClick={onOpenBookModal}
              className="mx-1 underline font-bold hover:text-red-700 transition-colors"
            >
              填写图书信息
            </button>
          </div>
        </div>
      )}

      {/* 一体化编辑容器 */}
      <div className={`relative flex flex-col border transition-all duration-200 rounded-xl overflow-hidden bg-white shadow-sm ${isFocused ? 'border-[#3B5BFF] ring-2 ring-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
        
        {/* 内部操作条 - 当 materialDuration > 0 或已填写 bookInfo 时显示 */}
        {(materialDuration > 0 || bookInfo) && (
          <div className="px-4 pt-3 pb-2 bg-gray-50/50 border-b border-gray-100/50 space-y-1.5">
            {materialDuration > 0 && (
              <>
                <div className="flex justify-between text-[11px] font-medium">
                  {/* Swapped order: Copywriting duration on the left, Material duration on the right */}
                  <div className="text-gray-400">口播时长 <span className={isMatch ? "text-green-500 font-bold" : "text-gray-700"}>{textDuration.toFixed(1)}s</span></div>
                  <div className="text-gray-400">素材时长 <span className="text-gray-700">{materialDuration.toFixed(1)}s</span></div>
                </div>
                <div className="h-1.5 w-full bg-gray-200/60 rounded-full overflow-hidden relative">
                  <div 
                    className={`h-full transition-all duration-700 ease-out ${isMatch ? 'bg-green-500' : isTooLong ? 'bg-red-400' : 'bg-blue-400'}`}
                    style={{ width: `${Math.min(100, (textDuration / (materialDuration || 1)) * 100)}%` }}
                  ></div>
                </div>
              </>
            )}
            
            <div className={`flex items-center gap-2 ${materialDuration > 0 ? 'justify-between' : 'justify-end'}`}>
              {materialDuration > 0 && (
                <div className="text-[10px] flex items-center gap-1 opacity-80">
                  {isMatch ? (
                    <span className="text-green-600 font-medium">时长匹配完成</span>
                  ) : isTooLong ? (
                    <span className="text-red-500">文案过长，请缩减</span>
                  ) : (
                    <span className="text-blue-500">{text.length === 0 ? "待生成文案" : "文案不足，请补充"}</span>
                  )}
                </div>
              )}

              {/* AI 按钮：只要 bookInfo 存在即显示 */}
              {bookInfo && (
                <button 
                  onClick={(e) => { e.stopPropagation(); aiButtonAction(); }}
                  disabled={isLoading}
                  className="flex items-center gap-1 text-[11px] font-bold text-[#3B5BFF] hover:text-[#2A48E6] transition-colors bg-white/60 hover:bg-white px-2 py-0.5 rounded border border-blue-100 hover:border-blue-200"
                >
                  {isLoading ? (
                    <i className="fa-solid fa-spinner animate-spin"></i>
                  ) : (
                    <i className={`fa-solid ${aiIcon}`}></i>
                  )}
                  {aiButtonLabel}
                </button>
              )}
            </div>
          </div>
        )}

        {/* 文本输入区 */}
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => { setIsFocused(true); setErrorMsg(null); }}
          onBlur={() => setIsFocused(false)}
          placeholder="请输入口播文案，或点击 AI 创作文案智能生成"
          className="w-full bg-transparent border-none p-4 text-[14px] outline-none leading-relaxed placeholder:text-gray-300 resize-none min-h-[120px]"
        />

        {/* 内部底部操作条 - 仅保留字数统计 */}
        <div className="px-4 pb-3 flex items-center justify-end">
          <div className="text-[11px] text-gray-300">
            {text.length} 字
          </div>
        </div>
      </div>

      {/* 其他通用错误提示 */}
      {errorMsg && !errorMsg.includes("填写图书信息") && (
        <div className="flex items-start gap-2 text-[12px] text-red-500 bg-red-50 p-2.5 rounded-lg border border-red-100 animate-in fade-in slide-in-from-top-1">
          <i className="fa-solid fa-circle-info mt-0.5"></i>
          <div className="flex-1">{errorMsg}</div>
        </div>
      )}
    </div>
  );
};

export default CopywritingArea;
