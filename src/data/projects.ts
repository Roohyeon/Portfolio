import type { Project } from './types';

// links 배열에 { label, href }를 넣으면 버튼이 생깁니다.
// 화면에 보이는 순서는 파일 맨 아래 ORDER 에서 정합니다.
const list: Project[] = [
  {
    id: 'urdoori',
    type: '개인 프로젝트 / 모바일 웹',
    name: '우리두리',
    summary: '오늘 하루를 사진 한 장과 제목으로 남기고, 서로 하트와 답글을 주고받는 신문 콘셉트 커플 다이어리 웹앱',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase Storage', 'Vercel'],
    period: '개발기간: 2026.11.18 ~ 진행 중',
    role: '1인, 기획, 디자인, 개발',
    myPart: '기획, UI 설계, 프론트엔드 개발 1인 진행',
    status: 'in-progress',
    highlights: ['기획을 다시 써서 홈, Dear Diary, 캘린더 3화면으로 범위 재정의', '둘이 동의해야 바뀌는 이번 주 1면, 하트와 답글로 반응'],
    links: [
      { label: '사이트 바로가기', href: 'https://uriduri-gamma.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Roohyeon/Uriduri' },
    ],
    images: [
      { src: '/projects/uriduri-home.jpg', alt: '우리두리 홈 화면, 이번 주 1면 기사와 이번 주 다른 기사' },
      { src: '/projects/uriduri-diary.jpg', alt: '우리두리 Dear Diary 화면, 요일 줄과 기록 카드, 상대 답글' },
      { src: '/projects/uriduri-calendar.jpg', alt: '우리두리 캘린더 화면, 기록 사진 달력과 둘의 할 일' },
    ],
    caseStudy: {
      brief:
        '커플이 오늘 하루를 사진 한 장과 제목으로 남기고, 서로 하트와 답글로 반응하는 다이어리 웹앱입니다. 겉모습은 두 사람만의 신문이지만, 말과 흐름은 누구나 바로 알 수 있게 쉽게 만들었습니다.',
      role: '기획, UI 설계, 프론트엔드 개발 1인 진행',
      constraints: [
        '1인 진행',
        '두 사람이 같은 기록을 함께 보고 반응하는 구조',
        '서버 연동 전에 화면부터 완성해야 함',
        '아이폰 Safari, 안드로이드 Chrome 세로 화면(폭 320~430px) 우선',
      ],
      approach: [
        '기능이 늘어 복잡해지자 기획서를 다시 써서 1차 범위를 홈, Dear Diary, 캘린더 세 화면으로 줄임',
        '기록은 3번, 반응은 2번 누르기 안에 시작하도록 핵심 흐름을 정하고 와이어프레임부터 설계',
        '한 주에 하나, 한 사람이 제안하고 다른 사람이 동의해야 바뀌는 이번 주 1면 규칙 설계',
        '캘린더에 기록 사진 달력과 둘의 할 일을 함께 두고, 할 일은 적은 사람만 고칠 수 있게 구현',
        '아이폰 HEIC 사진은 필요할 때만 변환 라이브러리를 불러오고, 사진을 다시 그려 용량을 줄이고 위치 정보 제거',
        '화면은 데이터 계층 하나만 부르게 분리해 기기 안 저장으로 먼저 완성하고, 사진은 Supabase Storage 비공개 버킷과 서명된 주소로 저장',
        '날짜와 주 계산, 1면 규칙, 할 일 정렬 같은 규칙을 함수로 빼서 테스트 91개로 확인',
        '터치 영역 44px, 글자 대비 4.5:1, 움직임 줄이기 설정 대응, 밀기 동작마다 같은 일을 하는 버튼 제공',
      ],
      outcome: [
        '홈, Dear Diary, 새 기록, 캘린더, 설정 화면 구현 및 Vercel 배포',
        '한 브라우저의 창 두 개로 두 사람을 흉내 내, 상대 화면에 바로 반영되는지 확인하는 개발 도구 제작',
      ],
      next: [
        '랜딩, 온보딩, 처음 설정 화면을 새 기획에 맞게 교체',
        '기록, 답글, 할 일 데이터를 Supabase로 옮겨 두 기기에서 공유',
        '실제 커플 사용자 피드백 수집',
      ],
    },
  },
  {
    id: 'last-one',
    type: '팀 프로젝트 IKUJO / 모바일 웹',
    name: 'LAST ONE',
    summary: '친구 4~6명이 한자리에 모여 각자 폰으로 참여하는 머더 미스터리 추리극 웹앱',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Zod', 'Vitest', 'Vercel'],
    period: '개발기간: 2026.11.25 ~ 2026.11.30',
    role: '팀 5명, 프론트엔드 개발',
    myPart: '홈, 방 입장, 대기실, 오프닝, 인물 카드, 유령 모드, 영상 재생까지 프론트엔드 화면 전체',
    highlights: ['유령 모드 화면과 영상 재생 컴포넌트 구현', '코드 리뷰를 반영해 폴링 요청 수 감소'],
    links: [
      { label: '사이트 바로가기', href: 'https://ikujo.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/IKUZO-org/ikujo' },
    ],
    images: [
      { src: '/projects/lastone-home.jpg', alt: 'LAST ONE 홈 화면, 방 코드 입력과 방 만들기' },
      { src: '/projects/lastone-opening.jpg', alt: 'LAST ONE 오프닝 화면, 영상과 장면 안내' },
      { src: '/projects/lastone-ghost.jpg', alt: 'LAST ONE 유령 전환 화면' },
    ],
    caseStudy: {
      brief:
        '머더 미스터리 추리극 웹앱입니다. 친구 4~6명이 한자리에 모여 각자 폰으로 방에 들어오면, 생방송 중 사망이라는 시나리오의 인물을 배정받고 라운드마다 단서를 모아 토론하고 범인을 투표합니다.',
      role: '프론트엔드 화면 전체 담당',
      constraints: ['약 1주의 개발 기간', '모든 폰이 같은 단계로 움직여야 함', '범인 같은 비밀이 브라우저에 새면 안 됨', '모바일 화면 우선'],
      approach: [
        '모바일 우선으로 홈, 닉네임 입력, 대기실, 오프닝, 인물 카드 화면 구현',
        '탈락한 플레이어의 폰은 유령 화면으로 바뀌고, 라운드마다 한 번 속삭임과 한 판에 한 번 출몰을 보낼 수 있게 구현',
        '영상 재생 컴포넌트를 공통으로 만들어 오프닝, 라운드, 유령 영상을 붙이고, 끝난 영상은 마지막 장면에 멈춰 두게 처리',
        'Zod로 시나리오 데이터 검사기를 만들어 없는 인물이나 단서를 참조하는 문제를 배포 전에 발견',
        '요청이 많다는 코드 리뷰를 받고 유령 화면을 폴링에서 빼 요청 수를 줄여 다시 PR, 남은 부분은 실제 문제가 될 때 논의하기로 합의',
        '이슈, 브랜치, PR, 리뷰, develop 머지 순서로 협업하고, PR마다 확인한 것과 못 한 것을 작업 기록으로 남김',
      ],
      outcome: ['Vercel 출시', '브라우저 번들에 시나리오 비밀과 서비스 키가 없는지 검사해 0건 확인'],
      next: ['실제 폰 여러 대로 한 판 전체 QA'],
    },
  },
  {
    id: 'ipetal',
    type: '개인 프로젝트 / 모바일 웹',
    name: 'IPETAL',
    summary: '한 일과 기분을 고르면 하루가 꽃잎이 되고, 꽃잎이 모여 정원이 되는 하루 1분 라이프로그 서비스',
    stack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Motion', 'Vercel'],
    period: '개발기간: 2026.11',
    role: '1인, 기획, 디자인, 개발',
    myPart: '기획, UI 디자인, 개발, 배포 1인 진행',
    highlights: ['Three.js로 연꽃, 연잎, 꽃잎을 3D로 구현', '기록 저장 순간 꽃잎이 연잎 위에 내려앉는 3D 연출'],
    links: [
      { label: '사이트 바로가기', href: 'https://ipetal.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Roohyeon/IPETAL' },
    ],
    images: [
      { src: '/projects/ipetal-done.jpg', alt: 'IPETAL 기록 완료 화면, 연잎 위에 내려앉은 3D 꽃잎' },
      { src: '/projects/ipetal-record.jpg', alt: 'IPETAL 오늘 기록 화면, 활동 키워드와 기분 선택' },
      { src: '/projects/ipetal-garden.jpg', alt: 'IPETAL 나의 정원, 월별 연잎으로 표현한 기록' },
      { src: '/projects/ipetal-pattern.jpg', alt: 'IPETAL 나의 패턴, 자주 남긴 키워드와 기분 통계' },
    ],
    caseStudy: {
      brief:
        '긴 일기는 부담스럽고 기록은 금방 끊깁니다. IPETAL은 오늘 한 일과 기분만 고르면 하루가 꽃잎 한 장이 되고, 꽃잎이 모여 한 달의 꽃과 정원이 되는 라이프로그 서비스입니다.',
      role: '기획, UI 디자인, 프론트엔드 개발, 배포 1인 진행',
      constraints: ['기획 포함 4일', '혼자 기획부터 배포까지', '백엔드 없이 동작해야 함', '모바일 화면 우선'],
      approach: [
        '기록 한 번에 1분이 넘지 않도록 질문을 한 일과 기분 두 가지로 줄이고, 자주 쓰는 키워드를 먼저 보여줌',
        '레퍼런스를 분석해 연꽃 정원 콘셉트를 정하고, Three.js와 React Three Fiber로 연꽃, 연잎, 꽃잎을 3D로 구현',
        '기록을 저장하는 순간 꽃잎이 연잎 위에 내려앉는 연출로 보상해 다시 기록하고 싶게 설계',
        '월별 정원에서 달력, 하루 기록으로 이어지는 탐색 구조를 만들고, 달력에서 바로 수정하거나 빈 날을 기록할 수 있게 구현',
        '패턴 리포트에서 자주 남긴 활동, 기분 분포, 활동별 기분을 보여주고, 원인과 결과가 아니라는 안내를 함께 표시',
        '저장 로직을 분리해 지금은 localStorage로 동작하고, 이후 실제 DB로 바꿀 수 있게 구성',
        '기능별 브랜치와 PR 5건으로 나눠 병합',
      ],
      outcome: [
        'Vercel 배포 완료, 체험 계정으로 로그인 없이 전체 흐름 체험 가능',
        '홈, 기록, 기록 완료, 나의 정원, 패턴 리포트, 마이페이지 구현',
      ],
      next: [],
    },
  },
  {
    id: 'jlpt-times',
    type: '개인 프로젝트 / WEB',
    name: 'JLPT TIMES',
    summary: '오늘의 NHK 뉴스에서 내 JLPT 레벨의 단어와 문법을 찾아, 기사 속에서 눌러 뜻을 보는 일본어 학습 웹앱',
    stack: ['Next.js', 'React', 'kuromoji', 'Chrome Translator API', 'Vercel'],
    period: '개발기간: 2026.10.08 ~ 2026.10.21',
    role: '1인, 기획, 디자인, 개발',
    myPart: '기획, 디자인, 개발, 배포 1인 진행',
    highlights: ['유료 AI API 없이 형태소 분석과 공개 사전으로 동작', '종이 신문 콘셉트 화면, 문단별 번역, 읽어주기'],
    links: [
      { label: '사이트 바로가기', href: 'https://jlpt-2.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Roohyeon/JLPT-2-' },
    ],
    images: [
      { src: '/projects/jlpt-word.jpg', alt: 'JLPT TIMES 기사 화면, 레벨별 밑줄 단어를 눌러 뜻 보기' },
      { src: '/projects/jlpt-front.jpg', alt: 'JLPT TIMES 첫 화면, 레벨 선택과 오늘의 NHK 뉴스 목록' },
    ],
    caseStudy: {
      brief:
        '교재 예문이 아니라 오늘 나온 일본 뉴스로 JLPT를 공부할 수 있게 만든 웹앱입니다. 원하는 레벨을 고르고 NHK 뉴스를 누르면, 기사 속 그 레벨의 단어에는 밑줄, 문법에는 색이 칠해지고 누르면 그 자리에서 뜻이 열립니다.',
      role: '기획, 디자인, 개발, 배포 1인 진행',
      constraints: [
        '회원가입이나 API 키 없이 누구나 바로 쓸 수 있어야 함',
        '비용이 드는 외부 API를 쓰지 않음',
        'NHK RSS는 CORS 때문에 브라우저에서 직접 부를 수 없음',
        '2010년 이후 JLPT 공식 어휘 목록이 공개되지 않음',
      ],
      approach: [
        '처음엔 AI API로 분석했지만, 키 없이 쓰는 사전 방식을 기본으로 바꾸고 AI 코드를 걷어냄',
        '형태소 분석기 kuromoji로 기사를 단어로 나누고 활용형은 사전형으로 바꾼 뒤, JLPT 단어 약 7,800개에서 레벨을 찾음. 목록에 없으면 가장 어려운 한자의 레벨로 추정해 따로 표시',
        '문법은 한국어 의미와 접속 설명을 붙인 약 150개 패턴을 직접 정리해 규칙으로 찾음',
        '단어 뜻은 한국어 위키낱말사전, Chrome 내장 번역, 영어 순으로 채우고, 기계 번역이면 화면에 표시',
        'NHK 공식 RSS를 Next.js 서버가 대신 가져오고 10분 캐시해 NHK 서버 부담을 줄임',
        '단어와 기사 번역은 사용자 브라우저 안에서만 돌려 기사를 외부로 보내지 않음',
        '종이 신문 레이아웃으로 화면을 개편하고, 문단별 번역 토글과 일본어 읽어주기 추가',
      ],
      outcome: [
        'Vercel 배포, 회원가입 없이 바로 사용 가능',
        'NHK 8개 분야 뉴스를 고르면 바로 분석하고, 최대 8,000자 직접 붙여넣기도 지원',
        '사용한 공개 데이터의 출처와 라이선스를 README와 NOTICE에 정리',
      ],
      next: ['Chrome 외 브라우저와 모바일에서도 한국어 번역 제공', '문법 패턴 확장'],
    },
  },
];

const byId = (id: string) => list.find((p) => p.id === id)!;

/** 대표 프로젝트: 섹션으로 펼쳐 보여 줌. 최대 3개 (팀 프로젝트 → 배포한 개인 프로젝트 순) */
const FEATURED = ['last-one', 'jlpt-times', 'ipetal'];
/** 그 밖의 프로젝트: 카드로 두고 누르면 모달 */
const MORE = ['urdoori'];

export const featuredProjects: Project[] = FEATURED.slice(0, 3).map(byId);
export const moreProjects: Project[] = MORE.map(byId);
