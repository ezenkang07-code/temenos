import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from './BrandStoryPage';

export function EsgPage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="ABOUT · ESG"
      title="ESG"
      description="자연과 공존하며 지속 가능한 쉼을 이어가는 테메노스의 환경·사회·지배구조 가치를 담았습니다."
      onBackHome={onBackHome}
    />
  );
}
