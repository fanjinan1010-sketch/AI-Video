
import { Sticker, AudioOption } from './types';

export const PRIMARY_COLOR = '#3B5BFF';
export const TEXT_TITLE_COLOR = '#333333';

export const WORDS_PER_SECOND = 4.5;

export const LOGO_URL = "https://raw.githubusercontent.com/fanjinan1010-sketch/AI--toolbox/refs/heads/main/%E4%B9%A6%E8%84%89logo1%404x.png";

export const FONT_OPTIONS = [
  { name: '系统默认', value: 'sans-serif' },
  { name: '站酷高端黑', value: '"ZCOOL KuaiLe", cursive' },
  { name: '阿里妈妈方圆体', value: '"Alimama FangYuanTi", sans-serif' },
  { name: '得意黑', value: 'SmileySans, sans-serif' },
  { name: '方正粗圆', value: 'cursive' }
];

export const MOCK_BOOK_DEMO = {
  title: "小王子",
  author: "安托万·德-圣-埃克苏佩里",
  description: "一部写给大人的童话，讲述了一位来自小行星的小王子，在旅途中遇到的各种人和事，最终感悟到爱与责任的真谛。",
  sellingPoints: "1. 治愈系文学巅峰之作；2. 跨越年龄的深刻哲思；3. 精致手绘插图风格。",
  targetAudience: "文学爱好者，亲子家庭，寻找内心平静的都市人",
  attachments: ["小王子预览.pdf"]
};

export const MOCK_MATERIALS = Array.from({ length: 5 }).map((_, i) => ({
  id: `mat-${i}`,
  thumbnail: `https://images.pexels.com/photos/${3314297 + i}/pexels-photo-${3314297 + i}.jpeg?auto=compress&cs=tinysrgb&w=400`,
  duration: 6,
}));

export const MOCK_STICKERS: Sticker[] = [
  { id: 's1', name: '爆笑接梗-黄蓝', ratio: '9:16', templateUrl: 'https://raw.githubusercontent.com/fanjinan1010-sketch/AI--toolbox/refs/heads/main/9-16%401x-2.jpg', previewUrl: 'https://raw.githubusercontent.com/fanjinan1010-sketch/AI--toolbox/refs/heads/main/9-16%401x.jpg' },
  { id: 's3', name: '文艺故事-3:4', ratio: '3:4', templateUrl: 'https://raw.githubusercontent.com/fanjinan1010-sketch/AI--toolbox/refs/heads/main/3-4%401x.jpg', previewUrl: 'https://raw.githubusercontent.com/fanjinan1010-sketch/AI--toolbox/refs/heads/main/3-4%401x-2.jpg' }
];

export const MOCK_BGM: AudioOption[] = [
  { id: 'bgm-1', name: '轻柔背景音', previewUrl: '#', category: '轻柔', duration: '02:27' },
  { id: 'bgm-2', name: '欢快节奏', previewUrl: '#', category: '欢快', duration: '01:45' },
  { id: 'bgm-3', name: '舒缓钢琴', previewUrl: '#', category: '舒缓', duration: '03:12' },
  { id: 'bgm-4', name: '古风雅韵', previewUrl: '#', category: '古风', duration: '02:50' },
  { id: 'bgm-5', name: '律动电子', previewUrl: '#', category: '节奏感', duration: '02:10' }
];

/* Added missing previewUrl: '#' to each voice option */
export const MOCK_VOICES: AudioOption[] = [
  { id: 'v-1', name: '少女音色', gender: 'female', description: '适用于营销，广告场景', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', category: '女生', previewUrl: '#' },
  { id: 'v-2', name: '成熟女性音色', gender: 'female', description: '适用于营销，广告场景', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka', category: '女生', previewUrl: '#' },
  { id: 'v-3', name: '青涩青年音色', gender: 'male', description: '适用于营销，广告场景', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jack', category: '男生', previewUrl: '#' },
  { id: 'v-4', name: '精英青年音色', gender: 'male', description: '适用于营销，广告场景', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver', category: '男生', previewUrl: '#' },
  { id: 'v-5', name: '霸道青年音色', gender: 'male', description: '适用于营销，广告场景', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo', category: '男生', previewUrl: '#' },
  { id: 'v-6', name: '甜美女性音色', gender: 'female', description: '适用于营销，广告场景', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mia', category: '女生', previewUrl: '#' }
];
