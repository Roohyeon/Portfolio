import type { Career, SkillGroup, TimelineItem } from './types';

export const profile = {
  name: '노현경',
  nameEn: 'Noh Hyeon Gyeong',
  logo: 'HK.',
  role: 'FRONTEND',
  photo: '/profile.jpg', // public/profile.jpg 에 사진을 넣으면 표시됩니다
  mainStack: 'React · TypeScript · Next.js',
  headline: ['기획 의도를', '화면으로', '완성합니다.'],
  intro: [
    '프론트엔드 개발자 노현경.',
    '자사몰 퍼블리셔·MD로 일하며 화면 하나가 사용자의 행동을 바꾸는 걸 직접 확인했습니다.',
  ],
  oneLiner: '화면이 사용자의 행동을 바꾼다는 걸 현장에서 배운 프론트엔드 개발자',
  keywords: ['반응형 퍼블리싱', '크로스브라우징', '웹 접근성', '유저 플로우 설계', '기획 협업'],
  stats: [
    { value: '1년 6개월', label: '퍼블리셔 · MD · 웹개발 실무' },
    { value: '3개', label: '직접 배포한 서비스 (LAST ONE · IPETAL · JLPT TIMES)' },
    { value: '4개', label: '정보처리산업기사 · GTQ 1급 등 자격증' },
  ],
  about: [
    '자사몰 운영 회사에 퍼블리셔로 입사해 상세 페이지, 배너·팝업, 기획전 페이지를 만들었고, 이후 MD 업무를 맡아 운영 전반을 경험하며 기획전 퍼블리싱을 병행했습니다. 쿠폰이 어디에 있느냐에 따라 사용률과 구매율이 달라지는 것을 보며, 사용자는 화면이 이끄는 대로 움직인다는 것을 배웠습니다.',
    '보여주는 화면을 넘어 사용자의 행동에 반응하는 화면을 만들고 싶어 프론트엔드 개발자로 방향을 정했습니다. 사용자가 어디서 망설이고 막히는지를 먼저 살피고, 기획자·디자이너의 의도를 정확하게 구현하는 개발자가 되겠습니다.',
  ],
  aiWay:
    'Claude Code에게 구현을 맡기되 규칙은 사람이 정합니다. LAST ONE에서는 인물 배정을 규칙 기반으로 두고 AI는 그 위에서만 쓰도록 정했고, PR마다 작업 기록에 확인한 것과 확인하지 못한 것을 나눠 남겼습니다.',
  workStyle: [
    {
      title: '사용자 흐름 먼저',
      desc: '화면을 만들기 전에 유저 플로우 · 정보 구조 · 와이어프레임부터 세웁니다.',
      proof: '우리두리 · 설계 단계부터 단계별 검증',
    },
    {
      title: '어떤 환경에서도 같은 화면',
      desc: '모바일 반응형, 크로스브라우징, 웹 접근성까지 확인하고 마무리합니다.',
      proof: '원달러샵 · 상세 · 기획전 페이지 반응형 구현',
    },
    {
      title: '확인하며 진행',
      desc: '회의 후 이해한 내용을 바로 정리해 확인하고, 리뷰는 열린 태도로 반영합니다.',
      proof: 'LAST ONE · PR 리뷰 반영해 쿼리 개선',
    },
    {
      title: '작게 나누고 순서 정하기',
      desc: '일정표와 체크리스트로 관리하고, 매일 우선순위를 정해 처리합니다.',
      proof: '케이앤에스컴퍼니 · MD와 퍼블리싱 병행',
    },
  ],
  contact: {
    email: 'nhk000718@naver.com',
    github: 'https://github.com/Roohyeon',
    blog: '', // 선택
  },
};

export const skills: SkillGroup[] = [
  { label: '주력', items: ['HTML5', 'CSS3', 'SASS', 'JavaScript', 'jQuery'] },
  {
    label: '사용 중',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Supabase', 'REST API', 'Zod'],
  },
  { label: '경험', items: ['Three.js (R3F)', 'Motion', 'kuromoji', 'Chrome Translator API', 'Vue.js'] },
  {
    label: '도구',
    items: ['Git · GitHub', 'Vercel', 'Vitest', 'Claude Code', 'Figma', 'Photoshop', 'Illustrator'],
  },
];

export const careers: Career[] = [
  {
    company: '케이앤에스컴퍼니',
    period: '2022.10 ~ 2023.08',
    duration: '11개월',
    role: '영업3팀 · MD & 퍼블리셔 & 배너 디자인',
    contributions: [
      '자사몰 "원달러샵" 상세 · 기획전 페이지 모바일 반응형 퍼블리싱, 크로스브라우징 · 웹 접근성 점검',
      '고객 의견을 모아 모바일 메인 배너, 상품 가독성 · 배치, 카테고리 이동 불편 개선',
      '크리스마스 기획전: 일정 조율 → 상세 구성 기획 → 디자인팀 전달 → 이벤트 설계 → 퍼블리싱',
      '구매대행 서비스 "바이콧" 런칭 및 서비스 체계 구축 참여',
    ],
    tags: ['Publishing', 'Responsive', 'UI 개선', 'MD'],
  },
  {
    company: '㈜디엠비코리아',
    period: '2022.02 ~ 2022.08',
    duration: '7개월',
    role: '웹개발자 · 웹 퍼블리싱',
    contributions: ['웹 퍼블리셔로 홈페이지 제작'],
    tags: ['Publishing', 'HTML/CSS'],
  },
];

export const education: TimelineItem[] = [
  // 최신순
  { period: '2026.10 – 2027.01', title: 'AI Native Career Camp', detail: 'LAST ONE · IPETAL 진행' },
  { period: '2026.02', title: '정보처리산업기사', detail: '한국산업인력공단' },
  { period: '2021.06 – 2022.02', title: 'UI/UX 웹디자인 & 웹퍼블리셔 과정', detail: '종로이젠아카데미학원' },
  { period: '2019.03 – 2021.02', title: '경인여자대학교 스마트IT과 졸업', detail: '학점 4.08 / 4.5' },
  { period: '2020.08', title: 'MOS Master', detail: 'Microsoft' },
  { period: '2020.03', title: '2종 보통 운전면허', detail: '경찰청(운전면허시험관리단)' },
  { period: '2020.01', title: 'GTQ 1급', detail: '한국생산성본부' },
];
