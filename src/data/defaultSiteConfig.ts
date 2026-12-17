import { FontFamilyKey, SiteConfig, ThemePreset } from '../types/site';

export const HERO_DEFAULT_IMAGE = '/src/assets/images/hero_hongkong_nightscape_1797502629949.jpg';
export const WORSHIP_DEFAULT_IMAGE = '/src/assets/images/worship_light_cross_1797502632049.jpg';
export const GREETING_DEFAULT_IMAGE = '/src/assets/images/greeting_pastoral_study_1797321334177.jpg';
export const SERMON_DEFAULT_IMAGE = '/assets/aistudio/back01_0697fd84.JPG';

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'luxury-bw',
    name: '소프트 차콜 & 화이트',
    description: '부드러운 딥 차콜과 온화한 오프화이트의 편안한 대비 (기본값)',
    bgColor: '#141619',
    surfaceColor: '#1C1F24',
    accentColor: '#F7F7F5',
    mutedColor: '#BCC0C8',
  },
  {
    id: 'warm-dark',
    name: '웜 스톤 & 아이보리',
    description: '따뜻한 웜 차콜과 부드러운 아이보리의 온화한 성전 무드',
    bgColor: '#181614',
    surfaceColor: '#221F1C',
    accentColor: '#F6F2EA',
    mutedColor: '#C2BBB2',
  },
  {
    id: 'charcoal-gold',
    name: '소프트 차콜 골드',
    description: '부드러운 차콜 바탕 위에 은은한 샴페인 골드 포인트',
    bgColor: '#15161A',
    surfaceColor: '#1E2026',
    accentColor: '#EFE0C6',
    mutedColor: '#BCC0C8',
  },
  {
    id: 'pure-black',
    name: '딥 블랙 모노크롬',
    description: '깊은 순수 블랙과 순백의 선명한 클래식 대비',
    bgColor: '#000000',
    surfaceColor: '#0C0C0E',
    accentColor: '#FFFFFF',
    mutedColor: '#A1A1AA',
  },
];

export const FONT_OPTIONS: {
  key: FontFamilyKey;
  label: string;
  description: string;
  displayStack: string;
  bodyStack: string;
}[] = [
  {
    key: 'pretendard',
    label: 'Pretendard + Noto Serif KR',
    description: '명조 제목과 모던 산세리프 본문의 에디토리얼 조화 (추천)',
    displayStack: '"Noto Serif KR", "Pretendard Variable", Pretendard, serif',
    bodyStack: '"Pretendard Variable", Pretendard, "Noto Sans KR", sans-serif',
  },
  {
    key: 'noto-serif',
    label: 'Noto Serif KR (본명조)',
    description: '깊이 있고 경건한 고전 인문학 서적 감성의 세리프체',
    displayStack: '"Noto Serif KR", Georgia, serif',
    bodyStack: '"Noto Serif KR", "Pretendard Variable", serif',
  },
  {
    key: 'noto-sans',
    label: 'Noto Sans KR (본고딕)',
    description: '단정하고 현대적인 균형감의 산세리프체',
    displayStack: '"Noto Sans KR", "Pretendard Variable", sans-serif',
    bodyStack: '"Noto Sans KR", "Pretendard Variable", sans-serif',
  },
  {
    key: 'gowun-batang',
    label: 'Gowun Batang (고운바탕)',
    description: '부드럽고 서정적인 한국어 바탕 서체',
    displayStack: '"Gowun Batang", "Noto Serif KR", serif',
    bodyStack: '"Pretendard Variable", "Gowun Batang", sans-serif',
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  version: 6,
  churchName: '홍콩온사랑교회',
  hero: {
    eyebrow: 'ONSARANG PRESBYTERIAN CHURCH OF HONG KONG',
    title: '홍콩온사랑교회',
    subtitle: '하나님을 사랑하고 이웃을 사랑하는 복음 중심의 선교적 공동체',
    visionLine: 'Worship · Knowing · Sharing · Mission',
    primaryCtaLabel: '예배시간 안내',
    secondaryCtaLabel: '인사말 보기',
    backgroundImage: HERO_DEFAULT_IMAGE,
  },
  greeting: {
    sectionTitle: '인사말',
    sectionSubtitle: 'GREETING & VISION',
    headline: '복음으로 세워지고 일상으로 뻗어가는 공동체',
    bodyText: `홍콩온사랑교회는 하나님을 사랑하고 이웃을 사랑하는 공동체를 꿈꿉니다.
함께 하나님을 예배하며 "Worship" 함께 하나님을 알아가며 "Knowing" 하나님을 전심으로 사랑하는 교회가 되기를 원하고
함께 삶을 나누며 "Sharing" 함께 복음을 전하며 "Mission" 이웃과 다음 세대와 열방을 사랑하는 교회가 되기를 소원합니다.
특히 하나님 사랑과 이웃 사랑이 교회의 문턱을 넘어 일상으로 뻗어가는 복음 중심의 건강한 선교적 공동체가 되기를 갈망합니다.
사랑하고 축복합니다.`,
    directionsLabel: '교회 오시는 길',
    directionsUrl: 'https://www.youtube.com/watch?v=8-zKjO6lZFU',
    image: GREETING_DEFAULT_IMAGE,
    imageCaption: '말씀과 기도로 세워가는 홍콩온사랑교회 공동체',
    visions: [
      {
        id: 'worship',
        index: '01',
        english: 'Worship',
        korean: '함께 하나님을 예배하며',
        description: '신령과 진정으로 드리는 예배를 통해 하나님의 임재와 은혜를 경험합니다.',
      },
      {
        id: 'knowing',
        index: '02',
        english: 'Knowing',
        korean: '함께 하나님을 알아가며',
        description: '살아 있는 말씀의 깊은 묵상과 배움으로 하나님을 전심으로 알아갑니다.',
      },
      {
        id: 'sharing',
        index: '03',
        english: 'Sharing',
        korean: '함께 삶을 나누며',
        description: '사랑과 섬김의 교제 안에서 서로의 기쁨과 아픔을 품는 가족이 됩니다.',
      },
      {
        id: 'mission',
        index: '04',
        english: 'Mission',
        korean: '함께 복음을 전하며',
        description: '홍콩과 다음 세대 그리고 열방을 향해 복음의 빛을 담대히 전합니다.',
      },
    ],
  },
  worship: {
    sectionTitle: '예배시간',
    sectionSubtitle: 'WORSHIP SCHEDULE',
    sectionDescription: '세대와 일상을 아우르며 하나님 앞에 나아가는 홍콩온사랑교회의 예배 및 양육 시간입니다.',
    backgroundImage: WORSHIP_DEFAULT_IMAGE,
    specialNotice: '매월 마지막 주일: 11시 온세대 예배와 순모임이 있습니다.',
    items: [
      {
        id: 'w-kinder',
        name: '유치부 예배 (조이온)',
        time: '11:00 AM',
        category: 'sunday',
        note: '영유아 · 미취학 아동 예배',
      },
      {
        id: 'w-elem',
        name: '유초등부 예배 (드림온)',
        time: '10:50 AM',
        category: 'sunday',
        note: '초등학생 맞춤 말씀과 찬양',
      },
      {
        id: 'w-youth',
        name: '청소년 예배 (비전온)',
        time: '09:30AM',
        category: 'sunday',
        note: '다음 세대 말씀 양육 및 교제',
      },
      {
        id: 'w-adult',
        name: '장년 예배',
        time: '11:00 AM',
        category: 'sunday',
        note: '다함께 드리는 주일 대예배',
      },
      {
        id: 'w-young',
        name: '젊은이 예배',
        time: '02:00 PM',
        category: 'sunday',
        note: '청년 · 대학생 예배 및 소그룹',
      },
      {
        id: 'w-morning',
        name: '아침예배',
        time: '화~금 아침 8:10 AM',
        category: 'weekday',
        note: '하루를 말씀과 기도로 여는 아침 묵상',
      },
      {
        id: 'w-bible',
        name: '수요성경공부',
        time: '학기제 운영',
        category: 'weekday',
        note: '체계적인 성경 강해와 삶의 나눔',
      },
      {
        id: 'w-friday',
        name: '금요찬양집회',
        time: '매월 마지막 금요일 7:30 PM',
        category: 'weekday',
        note: '깊은 찬양과 합심 기도의 밤',
      },
    ],
  },
  channels: {
    sectionTitle: '온라인 채널',
    sectionSubtitle: 'CONNECT WITH US',
    sectionDescription: '예배 실황, 주일 설교, 그리고 교회의 따뜻한 소식을 온라인 채널을 통해 언제 어디서나 만나보실 수 있습니다.',
    featuredTitle: '주일예배 실황 & 설교 말씀',
    featuredSubtitle: 'YOUTUBE OFFICIAL CHANNEL',
    featuredDescription: '홍콩온사랑교회 공식 유튜브 채널에서 매주 선포되는 주일 설교와 찬양의 은혜를 함께 나누세요.',
    featuredThumbnail: SERMON_DEFAULT_IMAGE,
    featuredUrl: 'https://www.youtube.com/@hkonsarang/featured',
    channels: [
      {
        id: 'ch-youtube',
        name: '유튜브 (YouTube)',
        englishName: 'Sermons & Live Worship',
        description: '설교 영상 및 주일 예배 실황을 고화질로 시청하실 수 있습니다.',
        url: 'https://www.youtube.com/@hkonsarang/featured',
        icon: 'youtube',
        visible: true,
      },
      {
        id: 'ch-kakao',
        name: '카카오채널 (KakaoTalk Channel)',
        englishName: 'Church News & Bulletin',
        description: '교회 주보 및 소식을 확인할 수 있습니다',
        url: 'https://pf.kakao.com/_nafxlxb',
        icon: 'kakao',
        visible: true,
      },
      {
        id: 'ch-facebook',
        name: '페이스북 (Facebook)',
        englishName: 'Community & Photo Album',
        description: '성도 간의 따뜻한 공동체 나눔과 사역 현장 사진첩을 확인하실 수 있습니다.',
        url: 'http://www.hkonsarang.org/main/sub.html?Mode=view&boardID=www30&num=4172&page=0&keyfield=&key=&bCate=',
        icon: 'facebook',
        visible: true,
      },
    ],
  },
  footer: {
    churchName: '홍콩온사랑교회',
    englishName: 'Onsarang Presbyterian Church of Hong Kong Limited',
    address: '6B Cheong Lee Industrial Bld. 206-208 Tsat Tsz Mui Rd, Quarry Bay, Hong Kong',
    contactInfo: '852-5618-8156, 070-8838-1724',
    email: 'chonsarang19910428@gmail.com',
    copyright: '© 2026 홍콩온사랑교회 (Onsarang Presbyterian Church of Hong Kong Limited). All rights reserved.',
  },
  theme: {
    presetId: 'luxury-bw',
    bgColor: '#141619',
    surfaceColor: '#1C1F24',
    accentColor: '#F7F7F5',
    mutedColor: '#BCC0C8',
    fontFamily: 'pretendard',
    headingScale: 'standard',
    bodySize: 16,
    sectionSpacing: 'comfortable',
  },
  seo: {
    title: '홍콩온사랑교회 | Hong Kong On Sarang Church',
    description:
      '하나님을 사랑하고 이웃을 사랑하는 공동체, 홍콩온사랑교회 공식 홈페이지입니다. 주일예배, 말씀, 나눔과 선교의 비전을 함께합니다.',
    keywords: '홍콩온사랑교회, 홍콩 한인교회, 온사랑교회, 주일예배, 홍콩 교회, Hong Kong On Sarang Church',
    ogTitle: '홍콩온사랑교회 | Hong Kong On Sarang Church',
    ogDescription:
      '하나님을 사랑하고 이웃을 사랑하는 공동체, 홍콩온사랑교회 공식 홈페이지입니다. 주일예배 안내 및 온라인 예배 실황을 확인하세요.',
    ogImage: HERO_DEFAULT_IMAGE,
  },
};
