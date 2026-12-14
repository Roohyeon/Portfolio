export interface ProjectCase {
  brief: string;
  role: string;
  constraints: string[];
  approach: string[];
  outcome: string[];
  next: string[];
}

export interface Project {
  id: string;
  type: string;
  name: string;
  summary: string;
  stack: string[];
  period: string;
  role: string;
  /** 카드에 강조해서 보여 줄 "내가 한 일" 한 줄 */
  myPart?: string;
  /** 진행 중인 프로젝트면 카드에 배지 표시 */
  status?: 'in-progress';
  highlights: string[];
  links: { label: string; href: string }[];
  /** public/ 기준 경로. 첫 번째 이미지가 카드 썸네일로 쓰임 */
  images?: { src: string; alt: string }[];
  caseStudy: ProjectCase;
}

export interface Career {
  company: string;
  period: string;
  duration: string;
  role: string;
  /** 회사에서 맡은 서비스 한 줄 */
  summary?: string;
  contributions: string[];
  result?: string;
  tags: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  detail?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}
