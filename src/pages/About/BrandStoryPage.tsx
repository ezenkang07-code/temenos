import { SubPageShell } from '../SubPage';

export interface SubMenuPageProps {
  onBackHome: () => void;
}

export function BrandStoryPage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="ABOUT · BRAND STORY"
      title="BRAND STORY"
      description="자연을 거스르지 않는 절제된 건축과 온전한 침묵이 머무는 테메노스의 이야기를 소개합니다."
      onBackHome={onBackHome}
    />
  );
}
