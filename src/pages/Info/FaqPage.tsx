import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function FaqPage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="INFO · FAQ"
      title="FAQ"
      description="예약, 체크인·체크아웃, 시설 이용과 관련하여 자주 묻는 질문을 모았습니다."
      onBackHome={onBackHome}
    />
  );
}
