
import React, { useState, useMemo } from 'react';
import { HistoryItem, HistoryStatus } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  historyList: HistoryItem[];
  onSelect: (item: HistoryItem, readonly?: boolean) => void;
  onCreateCopy: (item: HistoryItem) => void;
  onDelete: (id: string) => void;
  onRegenerate: (item: HistoryItem) => void;
  activeId: string | null;
}

const HistoryDrawer: React.FC<HistoryDrawerProps> = ({ 
  isOpen, 
  onClose, 
  historyList, 
  onSelect, 
  onCreateCopy,
  onDelete,
  onRegenerate,
  activeId 
}) => {
  const [activeTab, setActiveTab] = useState<'ALL' | HistoryStatus>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState('ALL');

  const filteredList = useMemo(() => {
    return historyList.filter(item => {
      const matchStatus = activeTab === 'ALL' || item.status === activeTab;
      const matchSearch = (item.bookInfo?.title || '').toLowerCase().includes(searchQuery.toLowerCase());
      const now = Date.now();
      const oneDay = 1000 * 60 * 60 * 24;
      const itemAge = now - item.createTime;
      
      let matchTime = true;
      if (timeFilter === 'TODAY') matchTime = itemAge < oneDay;
      else if (timeFilter === '7DAYS') matchTime = itemAge >= oneDay && itemAge < oneDay * 7;
      else if (timeFilter === '30DAYS') matchTime = itemAge >= oneDay * 7 && itemAge < oneDay * 30;
      else if (timeFilter === 'EARLIER') matchTime = itemAge >= oneDay * 30;

      return matchStatus && matchSearch && matchTime;
    });
  }, [historyList, activeTab, searchQuery, timeFilter]);

  const groupedHistory = useMemo(() => {
    const groups: Record<string, HistoryItem[]> = {
      '今天': [],
      '近 7 天': [],
      '近 30 天': [],
      '更早': []
    };

    const now = Date.now();
    const oneDay = 1000 * 60 * 60 * 24;

    filteredList.forEach(item => {
      const age = now - item.createTime;
      if (age < oneDay) groups['今天'].push(item);
      else if (age < oneDay * 7) groups['近 7 天'].push(item);
      else if (age < oneDay * 30) groups['近 30 天'].push(item);
      else groups['更早'].push(item);
    });

    return groups;
  }, [filteredList]);

  if (!isOpen) return null;

  const StatusLabel = ({ status }: { status: HistoryStatus }) => {
    const config: Record<HistoryStatus, { label: string, color: string, icon?: string }> = {
      'EDITING': { label: '编辑中', color: 'bg-blue-50 text-blue-600 border-blue-100', icon: 'fa-pen' },
      'DRAFT': { label: '草稿', color: 'bg-gray-100 text-gray-500 border-gray-200' },
      'GENERATING': { label: '生成中', color: 'bg-blue-50 text-blue-600 border-blue-100', icon: 'fa-spinner fa-spin' },
      'COMPLETED': { label: '已完成', color: 'bg-green-50 text-green-600 border-green-100', icon: 'fa-circle-check' },
      'FAILED': { label: '生成失败', color: 'bg-red-50 text-red-600 border-red-100', icon: 'fa-circle-exclamation' }
    };
    const { label, color, icon } = config[status];
    return (
      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${color} flex items-center gap-1`}>
        {icon && <i className={`fa-solid ${icon}`}></i>}
        {label}
      </span>
    );
  };

  const ActionButtons = ({ item }: { item: HistoryItem }) => {
    const commonBtnClass = "text-[12px] font-bold transition-all hover:underline";
    const primaryBtnClass = `${commonBtnClass} text-[#3B5BFF]`;
    const secondaryBtnClass = `${commonBtnClass} text-gray-500 hover:text-[#3B5BFF]`;
    const disabledBtnClass = "text-[12px] font-bold text-gray-300 cursor-not-allowed";

    switch (item.status) {
      case 'EDITING':
        return (
          <div className="flex items-center gap-4">
            <button onClick={(e) => { e.stopPropagation(); onCreateCopy(item); }} className={primaryBtnClass}>创建副本</button>
          </div>
        );
      case 'DRAFT':
        return (
          <div className="flex items-center gap-4">
            <button onClick={(e) => { e.stopPropagation(); onSelect(item, true); }} className={primaryBtnClass}>查看</button>
            <button onClick={(e) => { e.stopPropagation(); onCreateCopy(item); }} className={secondaryBtnClass}>创建副本</button>
          </div>
        );
      case 'GENERATING':
        return (
          <div className="flex items-center gap-4">
            <button className={disabledBtnClass}>查看</button>
            <button onClick={(e) => { e.stopPropagation(); onCreateCopy(item); }} className={secondaryBtnClass}>创建副本</button>
          </div>
        );
      case 'COMPLETED':
        return (
          <div className="flex items-center gap-4">
            <button onClick={(e) => { e.stopPropagation(); onSelect(item, true); }} className={primaryBtnClass}>查看</button>
            <button onClick={(e) => { e.stopPropagation(); onSelect(item, false); }} className={secondaryBtnClass}>编辑</button>
            <button onClick={(e) => { e.stopPropagation(); onCreateCopy(item); }} className={secondaryBtnClass}>创建副本</button>
            <button className={secondaryBtnClass}>下载</button>
          </div>
        );
      case 'FAILED':
        return (
          <div className="flex items-center gap-4">
            <button onClick={(e) => { e.stopPropagation(); onSelect(item, true); }} className={primaryBtnClass}>查看</button>
            <button onClick={(e) => { e.stopPropagation(); onCreateCopy(item); }} className={secondaryBtnClass}>创建副本</button>
            <button onClick={(e) => { e.stopPropagation(); onRegenerate(item); }} className={secondaryBtnClass}>重新生成</button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose}></div>
      <div className="absolute right-0 top-0 bottom-0 w-[500px] bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between shrink-0">
          <h2 className="text-lg font-bold text-gray-800">历史记录</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Status Tabs */}
        <div className="px-6 border-b border-gray-50 flex gap-6 shrink-0">
          {(['ALL', 'COMPLETED', 'GENERATING', 'DRAFT'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 text-[14px] font-medium border-b-2 transition-all relative ${
                activeTab === tab ? 'text-[#3B5BFF] border-[#3B5BFF]' : 'text-gray-400 border-transparent hover:text-gray-600'
              }`}
            >
              {tab === 'ALL' ? '全部' : tab === 'COMPLETED' ? '已完成' : tab === 'GENERATING' ? '生成中' : '草稿'}
            </button>
          ))}
        </div>

        {/* Filter Row */}
        <div className="p-6 pb-2 shrink-0">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-xs"></i>
              <input 
                type="text" placeholder="搜索关键词" value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs outline-none focus:border-[#3B5BFF] transition-all"
              />
            </div>
            <select 
              value={timeFilter} onChange={e => setTimeFilter(e.target.value)}
              className="w-[120px] px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs outline-none focus:border-[#3B5BFF] cursor-pointer"
            >
              <option value="ALL">全部时间</option>
              <option value="TODAY">今天</option>
              <option value="7DAYS">近 7 天</option>
              <option value="30DAYS">近 30 天</option>
              <option value="EARLIER">更早</option>
            </select>
          </div>
        </div>

        {/* List Content Area */}
        <div className="flex-1 overflow-y-auto px-6 py-2 space-y-8 scrollbar-hide">
          {(Object.entries(groupedHistory) as [string, HistoryItem[]][]).map(([groupName, items]) => (
            items.length > 0 && (
              <div key={groupName} className="space-y-4">
                <h3 className="text-[12px] font-bold text-gray-400 px-1">{groupName}</h3>
                <div className="space-y-3">
                  {items.map(item => (
                    <div 
                      key={item.id}
                      className={`group relative p-3 rounded-xl border transition-all bg-white hover:shadow-md hover:border-blue-100 ${
                        activeId === item.id ? 'border-[#3B5BFF] ring-1 ring-blue-50' : 'border-gray-100'
                      }`}
                    >
                      <div className="flex gap-4">
                        {/* Thumbnail */}
                        <div className="w-20 aspect-[9/16] rounded-lg bg-gray-100 overflow-hidden relative shrink-0 border border-gray-50">
                          <img src={item.thumbnail} className="w-full h-full object-cover" alt="Thumb" />
                          <div className="absolute bottom-1 right-1 px-1 py-0.5 bg-black/60 rounded text-[9px] text-white backdrop-blur-[2px]">
                            {item.duration.toFixed(1)}s
                          </div>
                        </div>

                        {/* Info & Actions */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5 relative">
                          <div className="space-y-1">
                            <div className="flex justify-between items-start">
                              <h4 className="text-[14px] font-bold text-gray-800 truncate pr-2">
                                {item.bookInfo?.title || '未命名配置'}
                              </h4>
                              <StatusLabel status={item.status} />
                            </div>
                            <p className="text-[11px] text-gray-400">
                              {new Date(item.createTime).toLocaleString([], { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>

                          <div className="flex items-center gap-4 mt-2">
                             <ActionButtons item={item} />
                          </div>

                          {/* Delete Icon - Bottom Right */}
                          <button 
                            onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
                            className="absolute bottom-0 right-0 p-2 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                            title="删除记录"
                          >
                            <i className="fa-solid fa-trash-can text-[14px]"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          ))}

          {filteredList.length === 0 && (
            <div className="h-64 flex flex-col items-center justify-center text-gray-300">
              <i className="fa-solid fa-box-open text-4xl mb-4 opacity-20"></i>
              <span className="text-[13px]">暂无匹配的记录</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryDrawer;
