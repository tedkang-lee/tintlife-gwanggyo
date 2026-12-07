/**
 * 틴트라이프 지점 설정 파일
 * 새 가맹점 사이트를 만들 때 이 파일만 수정하면 됩니다.
 */

const branchConfig = {
  brand: {
    name: '틴트라이프',
    nameEn: 'TINTLIFE',
    tagline: '허브로 완성하는 건강한 컬러 라이프',
    description:
      '자연에서 온 허브 성분으로 두피와 모발을 건강하게 지키는\n프리미엄 헤어 컬러 살롱입니다.',
  },

  branch: {
    name: '수원광교 본점',
    fullName: '틴트라이프 수원광교 본점',
    phone: '070-7537-0199',
    address: '경기 수원시 영통구 대학1로8번길 76 1층',
    // 구조화 데이터용 도로명 주소 (시·구 제외)
    streetAddress: '대학1로8번길 76 1층',
    // 정기 휴무일 안내 문구. 비워 두면 화면에 표시되지 않습니다.
    closedDay: '연중무휴',
    hours: '매일 10:00 ~ 19:00 (마지막 예약 18:00)',
    // 구조화 데이터용 영업시간 (요일별로 다르면 항목을 나눠 적으세요)
    openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '10:00', closes: '19:00' },
  },

  /**
   * 검색·AI 검색용 문구
   * h1: 페이지에 하나만 들어가는 대표 제목 (지역 + 서비스 + 지점명)
   */
  seo: {
    title: '수원 광교 새치·흰머리 염색 전문 | 틴트라이프 수원광교 본점',
    description:
      '수원 광교 새치·흰머리 염색 전문 살롱 틴트라이프 수원광교 본점. 커트 없이 염색만, 100% 예약제, 연중무휴 매일 10:00~19:00(마지막 예약 18:00). 뿌리염색 35,000원부터. 경기 수원시 영통구 대학1로8번길 76 1층.',
    h1: '수원 광교 새치·흰머리 염색 전문, 틴트라이프 수원광교 본점',
  },

  links: {
    booking: 'https://booking.naver.com/booking/13/bizes/480522',
    blog: 'https://blog.naver.com/tintlife',
    instagram: 'https://www.instagram.com/tint.life/',
    youtube: 'https://www.youtube.com/@tintlife.official',
    tiktok: 'https://www.tiktok.com/@tintlife_korea',
    kakao: '',
  },

  nav: [
    { label: '브랜드 소개', href: '#about' },
    { label: '시술 안내', href: '#services' },
    { label: '가격표', href: '#pricing' },
    { label: '고객 후기', href: '#reviews' },
    { label: '오시는 길', href: '#location' },
  ],

  pricing: [
    {
      category: '뿌리염색',
      items: [
        { name: '베이직', desc: '1cm 이하', price: 35000 },
        { name: '프리미엄', desc: '1cm 이하', price: 48000 },
      ],
    },
    {
      category: '염색 Short',
      items: [
        { name: '베이직', desc: '목선까지', price: 45000 },
        { name: '프리미엄', desc: '목선까지', price: 58000 },
      ],
    },
    {
      category: '염색 Medium',
      items: [
        { name: '베이직', desc: '어깨라인', price: 55000 },
        { name: '프리미엄', desc: '어깨라인', price: 68000 },
      ],
    },
    {
      category: '염색 Long',
      items: [
        { name: '베이직', desc: '어깨라인 아래', price: 65000 },
        { name: '프리미엄', desc: '어깨라인 아래', price: 78000 },
      ],
    },
  ],

  hero: {
    slides: [
      {
        eyebrow: '수원광교 본점',
        title: '허브로 완성하는\n건강한 컬러 라이프',
        subtitle: '자연유래 허브 성분으로 두피 자극 없이\n선명하고 지속력 있는 컬러를 경험하세요',
        bg: 'from-[#1E0E08] via-[#2C1810] to-[#3D2010]',
      },
      {
        eyebrow: '새치 고민 해결',
        title: '새치, 이제는\n걱정하지 마세요',
        subtitle: '완벽한 새치 커버로 자연스럽고\n생기 있는 헤어를 되찾으세요',
        bg: 'from-[#0E1520] via-[#1A2535] to-[#2C1810]',
      },
      {
        eyebrow: '맞춤 컬러 제안',
        title: '당신만을 위한\n맞춤 컬러',
        subtitle: '전문 컬리스트가 피부톤과 스타일에 맞는\n최적의 컬러를 제안해드립니다',
        bg: 'from-[#1A1A1A] via-[#2C2218] to-[#2C1810]',
      },
    ],
  },

  about: {
    title: '틴트라이프만의\n염색 전문 케어',
    description:
      '틴트라이프 수원광교 본점은 염색 전문 헤어샵입니다.\n\n커트 없이 오직 염색에만 집중합니다.\n허브 6종 자연 성분을 담은 프리미엄 염모제로\n두피 자극 없이 선명하고 오래 지속되는 컬러를 완성합니다.\n\n붉은기 없는 고급스러운 브라운 컬러,\n새치를 자연스럽게 덮어주는 맞춤 컬러링까지.\n전문 컬리스트와의 1:1 상담으로\n나에게 꼭 맞는 컬러를 찾아드립니다.',
    features: [
      { symbol: '✦', title: '허브 성분', desc: '자연유래 허브 추출물 함유' },
      { symbol: '◆', title: '전문 컬리스트', desc: '1:1 맞춤 컬러 상담 제공' },
      { symbol: '❖', title: '두피 케어', desc: '시술 중 두피 자극 최소화' },
      { symbol: '✿', title: '지속력', desc: '선명하고 오래 가는 컬러' },
    ],
  },

  services: [
    {
      id: 'greyhair',
      title: '새치커버',
      titleEn: 'Grey Hair Coverage',
      description:
        '허브 성분이 두피를 보호하며 완벽한 새치 커버를 실현합니다. 자극 없이 자연스러운 컬러로 젊고 건강한 모발을 유지하세요.',
      symbol: '✦',
      image: '/img/root_color.jpg',
    },
    {
      id: 'tonedown',
      title: '톤다운',
      titleEn: 'Tone Down',
      description:
        '과도한 밝기를 자연스럽게 낮춰 깊이 있는 컬러를 완성합니다. 허브의 영양으로 모발을 케어하면서 풍성하고 윤기있는 헤어를.',
      symbol: '◆',
      image: '/img/tone_down.jpg',
    },
    {
      id: 'carob',
      title: '케롭브라운',
      titleEn: 'Carob Brown',
      description:
        '케롭 열매에서 영감받은 따뜻하고 고급스러운 브라운 컬러. 동양인 피부에 가장 잘 어울리는 자연스러운 브라운 계열을 경험하세요.',
      symbol: '❖',
      image: '/img/kerob_color.jpg',
    },
  ],

  /**
   * 후기 기본값
   * 구글시트(lib/sheets.js)에서 후기를 가져오지 못했을 때 쓰입니다.
   * 실제 후기만 넣으세요. 비워 두면 블로그 바로가기만 표시됩니다.
   */
  reviews: [],
};

export default branchConfig;
