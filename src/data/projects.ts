import type { Project } from './types';

// links 배열에 { label, href }를 넣으면 버튼이 생깁니다.
// 화면에 보이는 순서는 파일 맨 아래 ORDER 에서 정합니다.
const list: Project[] = [
  {
    id: 'urdoori',
    type: '개인 프로젝트 / APP',
    name: '우리두리',
    summary: "커플 공유 다이어리 · '종이 신문 + 다이어리 꾸미기' 콘셉트 · 기획·설계 단계",
    stack: ['React', 'TypeScript', 'Figma'],
    period: '기획·설계 진행 중',
    role: '1인 기획 · UI 설계 · 개발 예정',
    status: 'in-progress',
    highlights: ['유저 플로우 · 정보 구조 · 와이어프레임 먼저 확정', 'AI와 함께 단계별로 설계 검증'],
    links: [],
    caseStudy: {
      brief:
        '커플이 함께 쓰는 공유 다이어리. 종이 신문 레이아웃과 다이어리 꾸미기 감성으로 기존 다이어리 앱과 차별화합니다.',
      role: '기획 · UI 설계 · 프론트엔드 개발(예정) 1인 진행',
      constraints: ['1인 진행', '두 사람이 같은 기록을 함께 보고 쓰는 구조', '꾸미기 자유도와 사용 편의 사이의 균형'],
      approach: [
        '코드보다 먼저 유저 플로우 · 정보 구조 · 와이어프레임을 세움',
        'AI와 함께 설계안을 하나씩 검증하며 단계별로 다듬음',
        '"신문 지면" 레이아웃을 다이어리 화면의 기본 틀로 정의',
      ],
      outcome: ['유저 플로우 · IA · 와이어프레임 설계 (TODO: 산출물 이미지 추가)'],
      next: ['핵심 화면부터 React + TypeScript로 구현', 'MVP 배포 후 실제 커플 사용자 피드백 수집'],
    },
  },
  {
    id: 'last-one',
    type: '팀 프로젝트 (IKUJO) / 모바일 웹',
    name: 'LAST ONE',
    summary: '친구 4~6명이 한자리에 모여 각자 폰으로 하는 즉흥 추리극 · 홈 · 방 · 배정 · 오프닝 · 유령 모드 · 영상 재생 개발',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Zod', 'Vitest', 'Vercel'],
    period: '개발기간: 2026.11.25 ~ 2026.11.30 (약 1주)',
    role: '팀 5명 · 역할: 개발 (머지된 PR 15건)',
    myPart: '시나리오 검사기 · 홈과 방 · 배정 규칙 · 오프닝 · 인물 카드 · 유령 모드 · 영상 재생 (팀 5명 중 개발 2명)',
    highlights: ['유령 모드 · 속삭임 · 출몰과 GameVideo 영상 재생 구현', '리뷰 반영해 유령 폰을 폴링에서 빼 요청 수 줄임'],
    links: [
      { label: '사이트 바로가기', href: 'https://ikujo.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/IKUZO-org/ikujo' },
    ],
    images: [
      { src: '/projects/lastone-home.jpg', alt: 'LAST ONE 홈 화면 - 방 코드 입력과 방 만들기' },
      { src: '/projects/lastone-opening.jpg', alt: 'LAST ONE 오프닝 화면 - 영상과 장면 안내' },
      { src: '/projects/lastone-ghost.jpg', alt: 'LAST ONE 유령 전환 화면 - 녹화가 끊겼어요' },
    ],
    caseStudy: {
      brief:
        "AI Native Career Camp 팀 IKUJO가 만든 머더 미스터리 추리극 웹앱입니다. 친구 4~6명이 한자리에 모여 각자 폰으로 방에 들어오면, 시나리오 「생방송 중 사망」의 인물을 배정받고 라운드마다 단서를 모아 토론하고 범인을 투표합니다.",
      role: '개발 · 시나리오 검사기, 홈과 방, 배정 규칙, 오프닝, 인물 카드, 유령 모드, 영상 재생 담당 (PO · 개발 · 디자인 · 영상 5명 중 개발 2명)',
      constraints: [
        '약 1주의 개발 기간',
        '모든 폰이 같은 단계로 움직여야 함 (실시간)',
        '범인 같은 비밀은 브라우저에 새면 안 됨',
        '모바일 화면 우선',
      ],
      approach: [
        '홈 · 닉네임 · 대기실과 방 서버 동작(만들기 · 입장 · 나가기 · 시작)을 Server Action으로 구현, 동시 입장 · 방장 이탈 같은 예외까지 처리',
        '인물 · 범인 · 단서 배정을 규칙 기반으로 만들고 검사기를 붙임. AI 배정은 규칙 위에서만 쓰고, 2번 실패하거나 15초가 넘으면 규칙 배정으로 돌아가게 설계',
        '시나리오 JSON 검사기(zod)로 없는 인물 · 단서 참조, 인원별로 고를 수 없는 범인을 미리 찾아냄',
        '유령 모드: 희생자 폰은 유령 화면으로 바뀌고 속삭임(라운드당 1번) · 출몰(판에 1번)을 보냄',
        '"쿼리가 많다"는 리뷰를 받고 유령 폰은 속삭임 폴링에서 빼 요청 수를 줄여 재PR, 남은 부분은 실제 문제가 될 때 논의하기로 합의',
        'GameVideo 컴포넌트로 오프닝 · 라운드 · 유령 영상을 붙이고, 끝난 영상은 마지막 장면에 멈춰 두게 함',
        '이슈 → 브랜치 → PR → 리뷰 → develop 머지 흐름, PR마다 작업 기록(확인한 것과 못 한 것) 작성',
      ],
      outcome: [
        'Vercel 출시 (main)',
        '머지된 PR 15건 · 배정 규칙 인원별(4 · 5 · 6명) 100판 테스트 통과',
        '브라우저 번들에 시나리오 비밀 · 서비스 키가 없는지 검사 (0건)',
      ],
      next: ['실제 폰 여러 대로 한 판 전체 QA', 'AI 배정 모델 연결 (현재 규칙 배정으로 동작)'],
    },
  },
  {
    id: 'ipetal',
    type: '개인 프로젝트 / 모바일 웹',
    name: 'IPETAL',
    summary: '하루 1분 라이프로그 · 한 일과 기분을 고르면 하루가 꽃잎이 되고, 꽃잎이 모여 정원이 되는 서비스',
    stack: ['Next.js', 'React', 'TypeScript', 'Three.js (R3F)', 'Motion', 'Vercel'],
    period: '개발기간: 2026.11 · AI Native Career Camp 4일 과제 (기획 포함)',
    role: '1인 · 기획 · 디자인 · 개발',
    myPart: '기획 · UI 디자인 · 개발 · 배포 전부 (1인)',
    highlights: ['기록 저장 순간을 3D 꽃잎 · 연잎 연출로 보상', '달력 · 패턴 리포트로 활동과 기분의 관계를 보여줌'],
    links: [
      { label: '사이트 바로가기', href: 'https://ipetal.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Roohyeon/IPETAL' },
    ],
    images: [
      { src: '/projects/ipetal-done.jpg', alt: 'IPETAL 기록 완료 화면 - 연잎 위에 내려앉은 3D 꽃잎' },
      { src: '/projects/ipetal-record.jpg', alt: 'IPETAL 오늘 기록 화면 - 활동 키워드와 기분 선택' },
      { src: '/projects/ipetal-garden.jpg', alt: 'IPETAL 나의 정원 - 월별 연잎으로 표현한 기록' },
      { src: '/projects/ipetal-pattern.jpg', alt: 'IPETAL 나의 패턴 - 자주 남긴 키워드와 기분 통계' },
    ],
    caseStudy: {
      brief:
        '긴 일기는 부담스럽고 기록은 금방 끊깁니다. IPETAL은 오늘 한 일(키워드)과 기분만 고르면 하루가 꽃잎 한 장이 되고, 꽃잎이 모여 한 달의 꽃과 정원이 되는 라이프로그 서비스입니다. AI Native Career Camp에서 4일 동안 AI를 활용해 문제를 정의하고 해결하는 개인 과제로 만들었습니다.',
      role: '기획 · UI 디자인 · 프론트엔드 개발 · 배포 1인 진행',
      constraints: ['기획 포함 4일 (개발 커밋 11.01 ~ 11.03)', '혼자 기획부터 배포까지', '백엔드 없이 동작해야 함', '모바일 화면 우선'],
      approach: [
        '기록 한 번에 1분이 넘지 않도록 질문을 두 개(한 일 · 기분)로 줄이고, 자주 쓰는 키워드를 먼저 보여줌',
        '저장 순간을 React Three Fiber로 만든 3D 꽃잎이 연잎 위에 내려앉는 연출로 보상해 다시 기록하고 싶게 설계',
        '월별 연잎 정원 → 달력 → 하루 기록으로 이어지는 탐색 구조, 달력에서 바로 수정 · 빈 날 기록 가능',
        '패턴 리포트에서 자주 남긴 활동, 기분 분포, 활동별 기분을 보여주고 "원인과 결과가 아니다"라는 안내를 함께 표시',
        '저장 로직을 repository 계층으로 분리해 지금은 localStorage, 이후 실제 DB로 바꿀 수 있게 구성',
        '기능별 브랜치 → PR 5건으로 나눠 병합',
      ],
      outcome: [
        'Vercel 배포 완료 · 체험 계정으로 로그인 없이 전체 흐름 체험 가능',
        '홈 · 기록 · 기록 완료 · 나의 정원 · 패턴 리포트 · 마이페이지 구현',
        '기획 · 디자인에 시간을 많이 써 개발 일정이 빠듯했던 경험 → 이후 기획에 시간 상한을 두고 결과물이 나오면 다음 단계로 넘어가는 방식으로 개선',
      ],
      next: ['실제 로그인 · DB 연결 (현재 체험 로그인 + localStorage)', '태블릿 · PC 레이아웃 (현재 모바일 화면으로 통일)'],
    },
  },
  {
    id: 'jlpt-times',
    type: '개인 프로젝트 / WEB',
    name: 'JLPT TIMES',
    summary: '오늘의 NHK 뉴스에서 내 JLPT 레벨의 단어 · 문법을 찾아, 기사 속에서 눌러 뜻을 보는 일본어 학습 웹앱',
    stack: ['Next.js', 'React', 'kuromoji', 'Chrome Translator API', 'Vercel'],
    period: '개발기간: 2026.10.08 ~ 2026.10.21',
    role: '1인 · 기획 · 디자인 · 개발',
    myPart: '기획 · 디자인 · 개발 · 배포 전부 (1인)',
    highlights: ['유료 AI API 없이 형태소 분석 + 공개 사전으로 동작', '종이 신문 콘셉트 화면 · 문단별 번역 · 읽어주기'],
    links: [
      { label: '사이트 바로가기', href: 'https://jlpt-2.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Roohyeon/JLPT-2-' },
    ],
    images: [
      { src: '/projects/jlpt-word.jpg', alt: 'JLPT TIMES 기사 화면 - 레벨별 밑줄 단어를 눌러 뜻 보기' },
      { src: '/projects/jlpt-front.jpg', alt: 'JLPT TIMES 첫 화면 - 레벨 선택과 오늘의 NHK 뉴스 목록' },
    ],
    caseStudy: {
      brief:
        '교재 예문이 아니라 오늘 나온 일본 뉴스로 JLPT를 공부할 수 있게 만든 웹앱입니다. 원하는 레벨(N5~N1)을 고르고 NHK 뉴스를 누르면, 기사 속 그 레벨의 단어에는 밑줄, 문법에는 색이 칠해지고 누르면 그 자리에서 뜻이 열립니다.',
      role: '기획 · 디자인 · 개발 · 배포 1인 진행',
      constraints: [
        '회원가입 · API 키 없이 누구나 바로 쓸 수 있어야 함',
        '비용이 드는 외부 API를 쓰지 않음',
        'NHK RSS는 브라우저에서 직접 부를 수 없음 (CORS)',
        '2010년 이후 JLPT 공식 어휘 목록이 공개되지 않음',
      ],
      approach: [
        '처음엔 AI API로 분석했으나, 키 없이 쓰는 사전 모드를 기본으로 바꾸고 AI 코드를 걷어냄',
        '형태소 분석기 kuromoji로 기사를 단어로 나누고(활용형은 사전형으로) JLPT 단어 목록 약 7,800개에서 레벨을 찾음. 목록에 없으면 가장 어려운 한자의 레벨로 추정해 「추정」 표시',
        '문법은 한국어 의미 · 접속 설명을 붙인 약 150개 패턴을 직접 정리해 규칙으로 찾음',
        '단어 뜻은 한국어 위키낱말사전 → Chrome 내장 번역 → 영어 순으로 채우고, 출처(기계 번역)를 화면에 표시',
        'NHK 공식 RSS를 서버(Route Handler)가 대신 가져오고 10분 캐시해 NHK 서버 부담을 줄임',
        '단어 · 기사 번역은 사용자 브라우저 안(Chrome Translator API)에서만 돌려 기사를 외부로 보내지 않음',
        '종이 신문 레이아웃으로 화면을 개편하고, 문단별 번역 토글 · 일본어 읽어주기 추가',
      ],
      outcome: [
        'Vercel 배포 · 회원가입 없이 바로 사용 가능',
        'NHK 8개 분야 뉴스를 고르면 바로 분석 · 직접 붙여넣기(최대 8,000자)도 지원',
        '사용한 공개 데이터 출처와 라이선스(MIT, CC BY-SA)를 README · NOTICE에 정리',
      ],
      next: [
        '좁은 화면에서 오른쪽 끝 단어의 뜻 상자가 화면 밖으로 나가는 문제 수정',
        'Chrome 외 브라우저 · 모바일에서도 한국어 번역 제공',
        '문법 패턴 확장',
      ],
    },
  },
];

/** 카드 순서: 팀 프로젝트(기여 범위가 가장 분명) → 배포한 개인 프로젝트 → 진행 중 */
const ORDER = ['last-one', 'jlpt-times', 'ipetal', 'urdoori'];

export const projects: Project[] = ORDER.map((id) => list.find((p) => p.id === id)!);
