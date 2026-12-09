import type { SubMenuPageProps } from '../About';
import {
  VillaDetailTemplate,
  createVillaSlides,
  type VillaDetailPageConfig,
} from './VillaDetailTemplate';

const VALLEY_SUITE_CONFIG: VillaDetailPageConfig = {
  title: '밸리 스위트 에스테이트',
  detailAriaLabel: '밸리 스위트 에스테이트 상세',
  sliderAriaLabel: 'Valley Suite 객실 이미지 슬라이드',
  introTitle: '밸리 스위트, 영혼을 깨우는 럭셔리 웰니스 성소',
  slides: createVillaSlides('Valley Suite'),
  roomImageArrowColors: ['main-font-color', 'bg-color', 'bg-color'],
  rooms: [
    {
      id: 'valley-suite-temenos',
      name: 'Suite (temenos Suite)',
      meta: '기본형 / 최대 3명',
      details: ['침실 1', '|', '침구 1', '|', '욕실 1'],
      benefit: '조식 포함',
      nightlyPrice: 550000,
      imageSrc: '/images/lodge-valley-01.jpg',
      imageAlt: 'TEMENOS Valley Suite - Suite (temenos Suite)',
    },
    {
      id: 'valley-suite-estate',
      name: 'suite (estate)',
      meta: '기본형 / 최대 5명',
      details: ['침실 2', '|', '침구 2', '|', '욕실 2'],
      benefit: '조식 포함',
      nightlyPrice: 680000,
      imageSrc: '/images/lodge-valley-02.jpg',
      imageAlt: 'TEMENOS Valley Suite - suite (estate)',
    },
    {
      id: 'valley-suite-3-bedrooms',
      name: 'Villa, 3 Bedrooms (Pool Villa)',
      meta: '기본형 / 최대 8명',
      details: ['침실 3', '|', '침구 4', '|', '욕실 3'],
      benefit: '조식 포함',
      nightlyPrice: 890000,
      imageSrc: '/images/lodge-valley-03.jpg',
      imageAlt: 'TEMENOS Valley Suite - 3 Bedrooms (Pool Villa)',
    },
  ],
};

export function ValleySuitePage(props: SubMenuPageProps) {
  return <VillaDetailTemplate {...props} config={VALLEY_SUITE_CONFIG} />;
}
