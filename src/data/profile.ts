import type { Career, SkillGroup, TimelineItem } from './types';

export const profile = {
  name: '노현경',
  // 첫 화면 설명 둘째 줄
  tagline: '사용자가 막히는 곳에서 답이 되는 화면을 만듭니다.',
  // About 맨 위 자기소개 요약
  aboutLead: [
    '웹퍼블리셔로 자사몰 상세페이지와 기획전을 반응형으로 구현했고, 지금은 React, TypeScript, Next.js로 서비스를 기획부터 배포까지 만들고 있습니다.',
    '실무에서 다진 화면 구현력에 AI 활용 역량을 더해, 사용자가 헤매지 않는 화면을 끝까지 완성하겠습니다.',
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
      title: '문제의 원인부터 찾습니다',
      summary: '막힌 지점마다 원인을 확인하고 맞는 방법으로 풀었습니다.',
      items: [
        'NHK 뉴스를 브라우저에서 바로 부를 수 없는 문제를 Next.js 서버가 대신 가져오는 방식으로 해결했습니다.',
        '아이폰 사진이 브라우저에서 깨지는 문제를 필요할 때만 변환 라이브러리를 불러오는 방식으로 풀었습니다.',
        '받은 코드 리뷰를 반영해 불필요한 폴링 요청을 줄이고 다시 올렸습니다.',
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
