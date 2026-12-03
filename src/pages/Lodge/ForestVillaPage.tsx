import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function ForestVillaPage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="LODGE · FOREST VILLA"
      title="FOREST VILLA"
      description="울창한 숲의 고요함을 가장 가까이에서 마주하는 프라이빗 독채입니다."
      onBackHome={onBackHome}
    />
  );
}
