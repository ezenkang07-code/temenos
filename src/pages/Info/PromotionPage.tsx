import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function PromotionPage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="INFO · PROMOTION"
      title="PROMOTION"
      description="계절마다 준비되는 테메노스의 특별한 웰니스 프로그램과 프로모션을 안내합니다."
      onBackHome={onBackHome}
    />
  );
}
