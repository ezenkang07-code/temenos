import type { SubMenuPageProps } from '../About';
import {
  VillaDetailTemplate,
  type VillaDetailPageConfig,
} from './VillaDetailTemplate';

const FOREST_VILLA_SLIDES = Array.from({ length: 6 }, (_, index) => {
  const num = String(index + 1).padStart(2, '0');
  return {
    id: `forest-villa-slide-${index + 1}`,
    imageSrc: `/images/forest-villa-main-${num}.jpg`,
    imageAlt: `TEMENOS Forest Villa 전경 ${index + 1}`,
  };
});

const FOREST_VILLA_CONFIG: VillaDetailPageConfig = {
  title: '포레스트 빌라 에스테이트',
  detailAriaLabel: '포레스트 빌라 에스테이트 상세',
  sliderAriaLabel: 'Forest Villa 객실 이미지 슬라이드',
  introTitle: '포레스트 빌라, 영혼을 깨우는 럭셔리 웰니스 성소',
  slides: FOREST_VILLA_SLIDES,
  roomImageArrowColors: ['bg-color', 'bg-color', 'bg-color'],
  rooms: [
    {
      id: 'forest-villa-suite-terrace',
      name: 'Suite, Terrace',
      meta: '기본형 / 최대 3명',
      details: ['침실 1', '|', '침구 1', '|', '욕실 1'],
      benefit: '조식 포함',
      nightlyPrice: 550000,
      imageSrc: '/images/lodge-forest-01.jpg',
      imageAlt: 'TEMENOS Forest Villa - Suite, Terrace',
      imageSlides: [
        {
          imageSrc: '/images/forest-slide-1.jpg',
          imageAlt: 'TEMENOS Forest Villa Suite, Terrace 이미지 1',
        },
        {
          imageSrc: '/images/forest-slide-2.jpg',
          imageAlt: 'TEMENOS Forest Villa Suite, Terrace 이미지 2',
        },
      ],
    },
    {
      id: 'forest-villa-2-bedrooms',
      name: 'Villa, 2 Bedrooms (Garden Pool)',
      meta: '기본형 / 최대 5명',
      details: ['침실 2', '|', '침구 2', '|', '욕실 2'],
      benefit: '조식 포함',
      nightlyPrice: 680000,
      imageSrc: '/images/lodge-forest-02.jpg',
      imageAlt: 'TEMENOS Forest Villa - 2 Bedrooms (Garden Pool)',
      imageSlides: [
        {
          imageSrc: '/images/forest-slide-3.jpg',
          imageAlt: 'TEMENOS Forest Villa 2 Bedrooms 이미지 1',
        },
        {
          imageSrc: '/images/forest-slide-4.jpg',
          imageAlt: 'TEMENOS Forest Villa 2 Bedrooms 이미지 2',
        },
      ],
    },
    {
      id: 'forest-villa-3-bedrooms',
      name: 'Villa, 3 Bedrooms (Pool Villa)',
      meta: '기본형 / 최대 8명',
      details: ['침실 3', '|', '침구 4', '|', '욕실 3'],
      benefit: '조식 포함',
      nightlyPrice: 890000,
      imageSrc: '/images/lodge-forest-03.jpg',
      imageAlt: 'TEMENOS Forest Villa - 3 Bedrooms (Pool Villa)',
      imageSlides: [
        {
          imageSrc: '/images/forest-slide-5.jpg',
          imageAlt: 'TEMENOS Forest Villa 3 Bedrooms 이미지 1',
        },
        {
          imageSrc: '/images/forest-slide-6.jpg',
          imageAlt: 'TEMENOS Forest Villa 3 Bedrooms 이미지 2',
        },
      ],
    },
  ],
};

export function ForestVillaPage(props: SubMenuPageProps) {
  return <VillaDetailTemplate {...props} config={FOREST_VILLA_CONFIG} />;
}
