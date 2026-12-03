import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function CellarPage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="SERVICE · CELLAR"
      title="CELLAR"
      description="세월의 결이 깃든 아늑하고 프라이빗한 테이스팅 라운지를 소개합니다."
      onBackHome={onBackHome}
    />
  );
}
