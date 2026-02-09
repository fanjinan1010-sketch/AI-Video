
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './Sidebar';
import PreviewArea from './components/PreviewArea';
import BookInfoModal from './components/BookInfoModal';
import HistoryDrawer from './components/HistoryDrawer';
import { BookInfo, VideoMaterial, StickerConfig, AudioSettings, HistoryItem } from './types';
import { MOCK_BOOK_DEMO, WORDS_PER_SECOND, MOCK_STICKERS, MOCK_BGM, MOCK_VOICES, MOCK_MATERIALS } from './constants';

const App: React.FC = () => {
  // --- Current Editing State ---
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [bookInfo, setBookInfo] = useState<BookInfo | null>(null);
  const [materials, setMaterials] = useState<VideoMaterial[]>([]);
  const [copyText, setCopyText] = useState("");
  const [stickerConfig, setStickerConfig] = useState<StickerConfig>({
    stickerId: null,
    mainTitleFont: 'sans-serif',
    subTitleFont: 'sans-serif',
    captionFont: 'sans-serif'
  });
  const [audioSettings, setAudioSettings] = useState<AudioSettings>({
    bgmId: MOCK_BGM[0].id,
    bgmVolume: 0.5,
    voiceId: MOCK_VOICES[0].id,
    voiceVolume: 1.0
  });

  // --- UI Control State ---
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // --- History State ---
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isReadonly, setIsReadonly] = useState(false);
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);
  
  const [historyList, setHistoryList] = useState<HistoryItem[]>([
    {
      id: 'h-editing',
      bookInfo: { ...MOCK_BOOK_DEMO, title: "正在编辑的童话书" },
      materials: MOCK_MATERIALS.slice(0, 3),
      copyText: "这是一段正在修改中的文案...",
      stickerConfig: { stickerId: 's1', mainTitleFont: 'sans-serif', subTitleFont: 'sans-serif', captionFont: 'sans-serif' },
      audioSettings: { bgmId: 'bgm-1', bgmVolume: 0.4, voiceId: 'v-1', voiceVolume: 0.8 },
      videoUrl: null,
      thumbnail: MOCK_MATERIALS[0].thumbnail,
      duration: 18,
      status: 'EDITING',
      createTime: Date.now() - 1000 * 60 * 5
    },
    {
      id: 'h-completed',
      bookInfo: { ...MOCK_BOOK_DEMO, title: "今日文学推介-已成片" },
      materials: MOCK_MATERIALS,
      copyText: "这是一段今天刚刚完成生成的精彩文案...",
      stickerConfig: { stickerId: 's1', mainTitleFont: 'sans-serif', subTitleFont: 'sans-serif', captionFont: 'sans-serif' },
      audioSettings: { bgmId: 'bgm-1', bgmVolume: 0.4, voiceId: 'v-1', voiceVolume: 0.8 },
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
      thumbnail: MOCK_MATERIALS[0].thumbnail,
      duration: 30,
      status: 'COMPLETED',
      createTime: Date.now() - 1000 * 60 * 60 * 1
    },
    {
      id: 'h-generating',
      bookInfo: { ...MOCK_BOOK_DEMO, title: "科幻解析生成中" },
      materials: MOCK_MATERIALS.slice(0, 2),
      copyText: "AI 正在深度解析内容中...",
      stickerConfig: { stickerId: 's3', mainTitleFont: 'sans-serif', subTitleFont: 'sans-serif', captionFont: 'sans-serif' },
      audioSettings: { bgmId: 'bgm-2', bgmVolume: 0.5, voiceId: 'v-2', voiceVolume: 0.9 },
      videoUrl: null,
      thumbnail: MOCK_MATERIALS[1].thumbnail,
      duration: 12,
      status: 'GENERATING',
      createTime: Date.now() - 1000 * 60 * 10
    },
    {
      id: 'h-draft',
      bookInfo: { ...MOCK_BOOK_DEMO, title: "系统自动暂存的草稿" },
      materials: [],
      copyText: "这是一段暂存的文案...",
      stickerConfig: { stickerId: null, mainTitleFont: 'sans-serif', subTitleFont: 'sans-serif', captionFont: 'sans-serif' },
      audioSettings: { bgmId: 'bgm-3', bgmVolume: 0.5, voiceId: 'v-3', voiceVolume: 1.0 },
      videoUrl: null,
      thumbnail: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=400',
      duration: 0,
      status: 'DRAFT',
      createTime: Date.now() - 1000 * 60 * 60 * 24 * 2
    },
    {
      id: 'h-failed',
      bookInfo: { ...MOCK_BOOK_DEMO, title: "生成失败的历史" },
      materials: MOCK_MATERIALS.slice(0, 3),
      copyText: "由于网络异常生成中断",
      stickerConfig: { stickerId: 's1', mainTitleFont: 'sans-serif', subTitleFont: 'sans-serif', captionFont: 'sans-serif' },
      audioSettings: { bgmId: 'bgm-1', bgmVolume: 0.5, voiceId: 'v-4', voiceVolume: 1.0 },
      videoUrl: null,
      thumbnail: MOCK_MATERIALS[2].thumbnail,
      duration: 18,
      status: 'FAILED',
      createTime: Date.now() - 1000 * 60 * 60 * 24 * 35
    }
  ]);

  const totalMaterialDuration = useMemo(() => materials.reduce((acc, m) => acc + m.duration, 0), [materials]);
  const textDuration = useMemo(() => copyText.length / WORDS_PER_SECOND, [copyText]);
  const activeSticker = useMemo(() => MOCK_STICKERS.find(s => s.id === stickerConfig.stickerId) || null, [stickerConfig.stickerId]);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const autoSaveToDraft = () => {
    const hasContent = bookInfo || materials.length > 0 || copyText.length > 0;
    if (!activeHistoryId && hasContent) {
      const newDraft: HistoryItem = {
        id: `draft-${Date.now()}`,
        bookInfo,
        materials,
        copyText,
        stickerConfig,
        audioSettings,
        videoUrl: null,
        thumbnail: materials[0]?.thumbnail || 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=400',
        duration: totalMaterialDuration,
        status: 'DRAFT',
        createTime: Date.now()
      };
      setHistoryList(prev => [newDraft, ...prev]);
      showToast("当前编辑已保存到历史记录（草稿）");
    }
  };

  const handleBookInfoSave = (info: BookInfo) => {
    setBookInfo(info);
    setIsBookModalOpen(false);
  };

  const handleDemoAction = (action: 'fill' | 'clear') => {
    if (isReadonly) return;
    if (action === 'fill') setBookInfo(MOCK_BOOK_DEMO);
    else setBookInfo(null);
  };

  const handleStartGenerate = () => {
    setIsGenerating(true);
    const newItem: HistoryItem = {
      id: `gen-${Date.now()}`,
      bookInfo,
      materials,
      copyText,
      stickerConfig,
      audioSettings,
      videoUrl: null,
      thumbnail: materials[0]?.thumbnail,
      duration: totalMaterialDuration,
      status: 'GENERATING',
      createTime: Date.now()
    };
    setHistoryList(prev => [newItem, ...prev]);
    setActiveHistoryId(newItem.id);
    setIsReadonly(true);

    setTimeout(() => {
      setIsGenerating(false);
      const url = `https://www.w3schools.com/html/mov_bbb.mp4`;
      setVideoUrl(url);
      setHistoryList(prev => prev.map(item => 
        item.id === newItem.id ? { ...item, status: 'COMPLETED', videoUrl: url } : item
      ));
    }, 4000);
  };

  const handleSelectHistory = (item: HistoryItem, readonly: boolean = true) => {
    autoSaveToDraft();
    setBookInfo(item.bookInfo);
    setMaterials(item.materials);
    setCopyText(item.copyText);
    setStickerConfig(item.stickerConfig);
    setAudioSettings(item.audioSettings);
    setVideoUrl(item.videoUrl);
    setActiveHistoryId(item.id);
    setIsReadonly(readonly);
    setIsHistoryOpen(false);
  };

  const handleCreateCopy = (item: HistoryItem) => {
    autoSaveToDraft();
    const newCopy: HistoryItem = {
      ...item,
      id: `copy-${Date.now()}`,
      status: 'DRAFT',
      createTime: Date.now(),
      videoUrl: null
    };
    setHistoryList(prev => [newCopy, ...prev]);
    handleSelectHistory(newCopy, false); // Direct edit mode for copy
    showToast("已创建副本并进入编辑模式");
  };

  const handleDeleteHistory = (id: string) => {
    if (window.confirm("确定删除该历史记录吗？")) {
      setHistoryList(prev => prev.filter(item => item.id !== id));
      if (activeHistoryId === id) {
        setBookInfo(null);
        setMaterials([]);
        setCopyText("");
        setVideoUrl(null);
        setActiveHistoryId(null);
        setIsReadonly(false);
      }
      showToast("已删除记录");
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white">
      <Header />
      
      {notification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[200] animate-in slide-in-from-top duration-300">
           <div className="bg-gray-900/90 backdrop-blur-md text-white px-6 py-2.5 rounded-full shadow-2xl flex items-center gap-2 text-sm font-medium">
             <i className="fa-solid fa-circle-check text-green-400"></i>
             {notification}
           </div>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          bookInfo={bookInfo}
          onOpenBookModal={() => setIsBookModalOpen(true)}
          onDemoAction={handleDemoAction}
          materials={materials}
          onMaterialsChange={setMaterials}
          copyText={copyText}
          onCopyTextChange={setCopyText}
          totalMaterialDuration={totalMaterialDuration}
          textDuration={textDuration}
          audioSettings={audioSettings}
          onAudioSettingsChange={setAudioSettings}
          stickerConfig={stickerConfig}
          onStickerConfigChange={setStickerConfig}
          onStartGenerate={handleStartGenerate}
          isGenerating={isGenerating}
          isReadonly={isReadonly}
          onContinueEdit={() => setIsReadonly(false)}
        />
        <div className="flex-1 bg-gray-50 relative">
          <PreviewArea 
            isGenerating={isGenerating} 
            videoUrl={videoUrl} 
            sticker={activeSticker} 
            onOpenHistory={() => setIsHistoryOpen(true)}
          />
        </div>
      </div>

      {isBookModalOpen && (
        <BookInfoModal 
          isOpen={isBookModalOpen}
          onClose={() => setIsBookModalOpen(false)}
          onSave={handleBookInfoSave}
          initialData={bookInfo}
        />
      )}

      <HistoryDrawer 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        historyList={historyList}
        onSelect={handleSelectHistory}
        onCreateCopy={handleCreateCopy}
        onDelete={handleDeleteHistory}
        onRegenerate={(item) => handleSelectHistory(item, false)}
        activeId={activeHistoryId}
      />
    </div>
  );
};

export default App;
