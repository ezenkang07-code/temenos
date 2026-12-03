import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function StoneVillaPage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="LODGE · STONE VILLA"
      title="STONE VILLA"
      description="자연석의 단단한 물성과 따스한 온기가 조화를 이루는 독채 공간입니다."
      onBackHome={onBackHome}
    />
  );
}
