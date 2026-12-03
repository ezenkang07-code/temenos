import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function HousePage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="SERVICE · HOUSE"
      title="HOUSE"
      description="바람의 소리와 햇살의 온기가 머무는 프라이빗 스테이 공간을 소개합니다."
      onBackHome={onBackHome}
    />
  );
}
