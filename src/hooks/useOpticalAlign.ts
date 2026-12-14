import { useLayoutEffect, useRef } from 'react';

/**
 * 큰 글자는 글꼴의 왼쪽 여백 때문에 실제 획이 줄 시작보다 안쪽에서 시작합니다.
 * 그 여백만큼 왼쪽으로 당겨, 아래 한국어 제목과 본문이 같은 세로선에 서도록 맞춥니다.
 */
export function useOpticalAlign<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = document.createElement('canvas').getContext('2d');
    if (!ctx) return;

    const align = () => {
      const cs = getComputedStyle(el);
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const bearing = -ctx.measureText(el.textContent ?? '').actualBoundingBoxLeft;
      el.style.marginLeft = bearing > 0 ? `${-bearing}px` : '';
    };

    align();
    document.fonts?.ready.then(align);
    window.addEventListener('resize', align);
    return () => window.removeEventListener('resize', align);
  }, []);

  return ref;
}
