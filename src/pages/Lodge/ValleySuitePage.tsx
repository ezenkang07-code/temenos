import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function ValleySuitePage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="LODGE · VALLEY SUITE"
      title="VALLEY SUITE"
      description="계곡의 물소리와 능선의 바람이 어우러지는 여유로운 스위트 객실입니다."
      onBackHome={onBackHome}
    />
  );
}
