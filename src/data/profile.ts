import type { Career, SkillGroup, TimelineItem } from './types';

export const profile = {
  name: '노현경',
  nameEn: 'Noh Hyeon Gyeong',
  logo: 'HK.',
  role: 'FRONTEND',
  photo: '/profile.jpg',
  mainStack: 'React, TypeScript, Next.js',
  headline: ['기획 의도를', '화면으로', '완성합니다.'],
  intro: [
    '프론트엔드 개발자 노현경.',
    '사용자가 막히는 곳에서 답이 되는 화면을 만듭니다.',
  ],
  // About 섹션: 제목, 한 줄 요약, 근거 목록
  aboutPoints: [
    {
      title: '사용자가 막히는 곳부터 봅니다',
      summary: '고객이 헤매던 화면을 고쳐 쿠폰 사용은 늘고 고객 문의는 줄었습니다.',
      items: [
        '쿠폰을 눈에 띄는 위치로 옮기고 상세페이지 정보 구성을 보완했습니다.',
        '고객 의견을 바탕으로 모바일 메인 배너, 상품 배치, 카테고리 이동 UI를 개선했습니다.',
        '화면을 만들기 전에 유저 플로우, 정보 구조, 와이어프레임부터 세웁니다.',
      ],
    },
    {
      title: '어떤 환경에서도 같은 화면으로',
      summary: '1년 6개월 동안 웹퍼블리셔로 일하며 상세페이지와 기획전을 반응형으로 구현했습니다.',
      items: [
        '모바일 반응형, 크로스브라우징, 웹 접근성까지 확인하고 마무리합니다.',
        '운세 서비스 웹사이트를 마크업부터 오픈까지 구현하며 PHP 백엔드 담당자와 협업했습니다.',
        '일정표와 체크리스트로 작업을 나누고, MD 업무와 퍼블리싱을 함께 진행했습니다.',
      ],
    },
    {
      title: 'AI로 빠르게, 판단은 직접',
      summary: '서비스 3개를 직접 배포했고, 팀 프로젝트에서 PR 15건이 머지되었습니다.',
      items: [
        'Claude Code에게 구현을 맡기되 규칙과 우선순위는 제가 정합니다.',
        'PR마다 확인한 것과 확인하지 못한 것을 나눠 작업 기록으로 남겼습니다.',
        '받은 코드 리뷰를 바로 반영해 불필요한 폴링 요청을 줄이고 다시 올렸습니다.',
      ],
    },
  ],
  contact: {
    email: 'nhk000718@naver.com',
    github: 'https://github.com/Roohyeon',
    blog: '', // 선택
  },
};

export const skills: SkillGroup[] = [
  { label: '주력', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Next.js'] },
  { label: '웹', items: ['반응형 웹', '웹 접근성', '크로스브라우징'] },
  {
    label: '프로젝트에서 사용',
    items: ['Tailwind CSS', 'Supabase', 'Zod', 'Three.js', 'React Three Fiber', 'kuromoji', 'jQuery'],
  },
  { label: '도구', items: ['Git', 'GitHub', 'Vercel', 'Claude Code', 'Figma', 'Photoshop'] },
];

export const careers: Career[] = [
  {
    company: '케이앤에스컴퍼니',
    period: '2022.10 ~ 2023.08',
    duration: '11개월',
    role: '웹퍼블리셔 & MD',
    summary: '자사몰 원달러샵 운영 및 구매대행 서비스 바이콧 런칭',
    contributions: [
      '상세페이지, 배너, 팝업, 기획전 페이지 반응형 구현 및 크로스브라우징 점검',
      '고객 의견 기반 모바일 메인 배너, 상품 배치, 카테고리 이동 UI 개선',
      '쿠폰 배치를 눈에 띄는 위치로 개선하고 상세 정보 구성을 보완해 쿠폰 사용 증가 및 고객 문의 감소 확인',
      '크리스마스 기획전 일정 조율부터 상세 구성 기획, 이벤트 설계, 퍼블리싱까지 단독 진행',
    ],
    tags: ['Publishing', 'Responsive', 'UI 개선', 'MD'],
  },
  {
    company: '㈜디엠비코리아',
    period: '2022.02 ~ 2022.08',
    duration: '7개월',
    role: '웹퍼블리셔',
    summary: '운세 서비스 웹사이트 구축',
    contributions: [
      '사주 운세 웹사이트 신규 구축 프로젝트 퍼블리싱 전담',
      '디자인 시안 기반 전체 페이지 마크업부터 오픈까지 프론트 화면 단독 구현',
      'HTML, CSS, jQuery로 페이지 레이아웃 및 사용자 인터랙션 구현',
      'PHP 백엔드 담당자와 협업해 데이터 연동 화면 구성',
    ],
    tags: ['Publishing', 'HTML/CSS', 'jQuery'],
  },
];

export const education: TimelineItem[] = [
  // 최신순
  {
    period: '2026.10 ~ 2027.01',
    title: '원티드랩 AI Native Career Camp',
    detail: '수료 예정, Claude Code를 활용한 서비스 기획, 설계, 개발 과정에서 LAST ONE, IPETAL 진행',
  },
  { period: '2026.02', title: '정보처리산업기사', detail: '한국산업인력공단' },
  {
    period: '2021.06 ~ 2021.12',
    title: 'UI/UX 웹디자인 & 웹퍼블리셔 과정',
    detail: '종로이젠아카데미, HTML, CSS, JavaScript, jQuery로 디자인 시안 기반 웹/모바일 페이지 구현',
  },
  { period: '2019.03 ~ 2021.02', title: '경인여자대학교 스마트IT과 졸업', detail: '학점 4.08 / 4.5' },
];
