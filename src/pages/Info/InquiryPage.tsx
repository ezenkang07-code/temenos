import { SubPageShell } from '../SubPage';
import type { SubMenuPageProps } from '../About/BrandStoryPage';

export function InquiryPage({ onBackHome }: SubMenuPageProps) {
  return (
    <SubPageShell
      eyebrow="INFO · INQUIRY"
      title="INQUIRY"
      description="프라이빗 스테이 및 프로그램 관련 1:1 문의를 남겨주시면 정성껏 답변드리겠습니다."
      onBackHome={onBackHome}
    />
  );
}
