import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function NoticePage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="INFO · NOTICE"
      title="NOTICE"
      description="테메노스의 주요 소식과 운영 안내 공지사항을 확인하실 수 있습니다."
      onBackHome={onBackHome}
    />
  );
}
