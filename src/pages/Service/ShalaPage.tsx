import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function ShalaPage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="SERVICE · SHALA"
      title="SHALA"
      description="숲의 숨결과 고요한 정적이 깃든 요가와 명상의 수련 공간을 만나보세요."
      onBackHome={onBackHome}
    />
  );
}
