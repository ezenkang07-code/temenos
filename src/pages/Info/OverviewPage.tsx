import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function OverviewPage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="INFO · OVERVIEW"
      title="OVERVIEW"
      description="테메노스 이용 안내와 오시는 길, 시설 전반에 대한 정보를 확인하실 수 있습니다."
      onBackHome={onBackHome}
    />
  );
}
