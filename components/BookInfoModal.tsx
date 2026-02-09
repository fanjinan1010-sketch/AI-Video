import React, { useState } from 'react';
import { BookInfo } from '../types';
import { PRIMARY_COLOR, MOCK_BOOK_DEMO } from '../constants';

interface BookInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (info: BookInfo) => void;
  initialData: BookInfo | null;
}

const BookInfoModal: React.FC<BookInfoModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState<BookInfo>(initialData || {
    title: "",
    author: "",
    description: "",
    sellingPoints: "",
    targetAudience: "",
    attachments: []
  });

  const handleInputChange = (field: keyof BookInfo, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFillDemo = () => {
    setFormData(MOCK_BOOK_DEMO);
  };

  const handleClear = () => {
    setFormData({
      title: "",
      author: "",
      description: "",
      sellingPoints: "",
      targetAudience: "",
      attachments: []
    });
  };

  const isFormEmpty = !formData.title && 
                     !formData.author && 
                     !formData.description && 
                     !formData.sellingPoints && 
                     !formData.targetAudience && 
                     formData.attachments.length === 0;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const names = Array.from(e.target.files).map((f: File) => f.name);
      handleInputChange('attachments', [...formData.attachments, ...names]);
    }
  };

  const removeAttachment = (index: number) => {
    const newAttachments = [...formData.attachments];
    newAttachments.splice(index, 1);
    handleInputChange('attachments', newAttachments);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Content */}
      <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-50">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              填写图书信息
            </h2>
            <p className="text-sm text-gray-400 mt-1">完善书籍背景，帮助 AI 为您打造更具吸引力的视频内容。</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl p-2 transition-colors">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="p-8 max-h-[70vh] overflow-y-auto space-y-6">
          <div className="flex gap-4">
            <div className="flex-1 space-y-2">
              <label className="text-sm font-medium text-gray-700">书名 <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                placeholder="请输入完整书名"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:border-blue-400 transition-colors text-sm"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
              />
            </div>
            <div className="flex-1 space-y-2">
              <label className="text-sm font-medium text-gray-700">作者</label>
              <input 
                type="text" 
                placeholder="请输入作者姓名"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:border-blue-400 transition-colors text-sm"
                value={formData.author}
                onChange={(e) => handleInputChange('author', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2 relative">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-gray-700">内容简介 <span className="text-red-500">*</span></label>
              <span className="text-[12px] text-gray-400">支持上传图书样张或证订单附件（最多10个文件）</span>
            </div>
            <div className="relative border border-gray-200 rounded-xl focus-within:border-blue-400 transition-all overflow-hidden bg-white">
              <textarea 
                rows={4}
                placeholder="手动输入描述或上传图书文件..."
                className="w-full px-4 py-4 outline-none text-sm resize-none"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
              />
              
              {/* Attachment Pills */}
              {formData.attachments.length > 0 && (
                <div className="px-4 pb-3 flex flex-wrap gap-2">
                  {formData.attachments.map((file, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-xs text-gray-600">
                      <i className="fa-solid fa-file-pdf text-red-400"></i>
                      <span className="max-w-[120px] truncate">{file}</span>
                      <button onClick={() => removeAttachment(i)} className="hover:text-red-500 transition-colors">
                        <i className="fa-solid fa-xmark"></i>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between px-4 py-3 border-t border-gray-50 bg-gray-50/20">
                <span className="text-[12px] text-gray-300">{formData.description.length}/2000</span>
                <label className="flex items-center gap-2 px-4 py-1.5 bg-white border border-gray-200 rounded-lg text-xs cursor-pointer hover:bg-gray-50 shadow-sm transition-all">
                  <i className="fa-solid fa-arrow-up-from-bracket"></i>
                  上传附件
                  <input type="file" multiple className="hidden" onChange={handleFileChange} />
                </label>
              </div>
            </div>
          </div>

          <div className="space-y-2">
             <div className="flex justify-between">
              <label className="text-sm font-medium text-gray-700">核心卖点</label>
              <span className="text-[12px] text-gray-300">{formData.sellingPoints.length}/3000</span>
            </div>
            <textarea 
              rows={3}
              placeholder="请输入图书的核心价值和卖点..."
              className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl outline-none focus:border-blue-400 transition-colors text-sm resize-none"
              value={formData.sellingPoints}
              onChange={(e) => handleInputChange('sellingPoints', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-gray-700">目标受众</label>
              <span className="text-[12px] text-gray-300">{formData.targetAudience.length}/500</span>
            </div>
            <textarea 
              rows={2}
              placeholder="例如：科幻读者、职场新人..."
              className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl outline-none focus:border-blue-400 transition-colors text-sm resize-none"
              value={formData.targetAudience}
              onChange={(e) => handleInputChange('targetAudience', e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center justify-between px-8 py-6 bg-gray-50/30 border-t border-gray-50">
          <div className="flex items-center">
            {isFormEmpty ? (
              <button 
                onClick={handleFillDemo}
                className="text-[14px] font-normal text-gray-400 hover:text-blue-500 transition-colors"
              >
                示例
              </button>
            ) : (
              <button 
                onClick={handleClear}
                className="text-[14px] font-normal text-gray-400 hover:text-blue-500 transition-colors"
              >
                清空
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-3">
            {/* Ghost style Cancel button - Large Size */}
            <button 
              onClick={onClose}
              className="h-[40px] px-6 rounded-[4px] text-gray-500 hover:bg-gray-100 transition-colors text-[14px] font-normal"
            >
              取消
            </button>
            {/* Main style Save button - Large Size */}
            <button 
              onClick={() => onSave(formData)}
              disabled={!formData.title || !formData.description}
              className={`h-[40px] px-8 rounded-[4px] text-white font-normal text-[14px] transition-all shadow-sm ${
                !formData.title || !formData.description ? 'bg-gray-300 cursor-not-allowed' : 'bg-[#3B5BFF] hover:bg-blue-700 active:scale-[0.98]'
              }`}
            >
              保存并返回
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookInfoModal;
