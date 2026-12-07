import { AboutKvSection } from '../About/AboutKvSection';
import type { SubMenuPageProps } from '../About/BrandStoryPage';
import './PromotionPage.css';

export function PromotionPage(_props: SubMenuPageProps) {
  return (
    <main className="promotion-page">
      <AboutKvSection
        title="PROMOTION"
        imageSrc="/images/info-kv.jpg"
        imageAlt="TEMENOS Promotion 키비주얼"
        scrollShrink={false}
      />
    </main>
  );
}
