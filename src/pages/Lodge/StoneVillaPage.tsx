import type { SubMenuPageProps } from '../About';
import {
  VillaDetailTemplate,
  createVillaSlides,
  type VillaDetailPageConfig,
} from './VillaDetailTemplate';

const STONE_VILLA_CONFIG: VillaDetailPageConfig = {
  title: '스톤 빌라 에스테이트',
  detailAriaLabel: '스톤 빌라 에스테이트 상세',
  sliderAriaLabel: 'Stone Villa 객실 이미지 슬라이드',
  introTitle: '스톤 빌라, 영혼을 깨우는 럭셔리 웰니스 성소',
  slides: createVillaSlides('Stone Villa'),
  roomImageArrowColors: ['bg-color', 'bg-color', 'bg-color'],
  rooms: [
    {
      id: 'stone-villa-suite-estate',
      name: 'Suite (estate)',
      meta: '기본형 / 최대 3명',
      details: ['침실 1', '|', '침구 1', '|', '욕실 1'],
      benefit: '조식 포함',
      nightlyPrice: 550000,
      imageSrc: '/images/lodge-stone-01.jpg',
      imageAlt: 'TEMENOS Stone Villa - Suite (estate)',
    },
    {
      id: 'stone-villa-2-bedrooms',
      name: 'Villa, 2 Bedrooms (pool villa)',
      meta: '기본형 / 최대 5명',
      details: ['침실 2', '|', '침구 2', '|', '욕실 2'],
      benefit: '조식 포함',
      nightlyPrice: 680000,
      imageSrc: '/images/lodge-stone-02.jpg',
      imageAlt: 'TEMENOS Stone Villa - 2 Bedrooms (pool villa)',
    },
    {
      id: 'stone-villa-3-bedrooms',
      name: 'Villa, 3 Bedrooms (Pool Villa)',
      meta: '기본형 / 최대 8명',
      details: ['침실 3', '|', '침구 4', '|', '욕실 3'],
      benefit: '조식 포함',
      nightlyPrice: 890000,
      imageSrc: '/images/lodge-stone-03.jpg',
      imageAlt: 'TEMENOS Stone Villa - 3 Bedrooms (Pool Villa)',
    },
  ],
};

export function StoneVillaPage(props: SubMenuPageProps) {
  return <VillaDetailTemplate {...props} config={STONE_VILLA_CONFIG} />;
}
