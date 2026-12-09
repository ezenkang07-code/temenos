import type { SubMenuPageProps } from '../About';
import {
  VillaDetailTemplate,
  type VillaDetailPageConfig,
} from './VillaDetailTemplate';

const STONE_VILLA_CONFIG: VillaDetailPageConfig = {
  title: '스톤 빌라 에스테이트',
  detailAriaLabel: '스톤 빌라 에스테이트 상세',
  sliderAriaLabel: 'Stone Villa 객실 이미지 슬라이드',
  introTitle: '스톤 빌라, 대지의 결을 품은 고요한 웰니스 성소',
  introBlocks: [
    {
      id: 'stone-villa-outdoor-pool',
      imageSrc: '/images/lodge-stone-img01.jpg',
      imageAlt: '스톤 빌라 야외 테라스와 개별 온수 풀',
      mediaClass: 'forest-villa-intro__media--1163-444',
      lines: [
        '거친 자연석과 짙은 원목이 어우러진 스톤 빌라의 야외 테라스에는 대지의 온기를 머금은 사계절 개별 온수 풀과 고요한 휴식 데크가 마련되어 있습니다.',
        '묵직한 석재 벽면을 스치는 부드러운 빛과 숲바람 속에서 즐기는 여유로운 유영, 그리고 해 질 녘 은은한 조명 아래 이어지는',
        '따뜻한 입욕까지 외부와 완전히 단절된 깊은 정적 속에서 몸과 마음의 긴장을 온전히 내려놓아 보세요.',
      ],
    },
    {
      id: 'stone-villa-interior',
      imageSrc: '/images/lodge-stone-img02.jpg',
      imageAlt: '자연석과 다크 우드로 완성한 스톤 빌라 실내',
      mediaClass: 'forest-villa-intro__media--1163-620',
      lines: [
        '대지의 견고한 물성을 담아낸 스톤 빌라의 실내는 자연석의 깊이 있는 질감과 차분한 다크 우드 톤, 그리고 공간을 감싸는 은은한 간접 조명이',
        '조화를 이루며 안정감 있는 휴식을 완성합니다. 넓은 통창 너머로 스며드는 사계절의 풍경을 마주한 채 프라이빗한 다이닝과 라운지 동선을 여유롭게 오가며,',
        '오직 당신만을 위한 밀도 높은 사색과 머무름의 시간을 경험해 보세요.',
      ],
    },
  ],
  slides: [
    {
      id: 'stone-villa-main-01',
      imageSrc: '/images/stone-villa-main-01.jpg',
      imageAlt: 'TEMENOS Stone Villa 메인 이미지 1',
    },
    {
      id: 'stone-villa-main-02',
      imageSrc: '/images/stone-villa-main-02.jpg',
      imageAlt: 'TEMENOS Stone Villa 메인 이미지 2',
    },
    {
      id: 'stone-villa-main-03',
      imageSrc: '/images/stone-villa-main-03.jpg',
      imageAlt: 'TEMENOS Stone Villa 메인 이미지 3',
    },
    {
      id: 'stone-villa-main-04',
      imageSrc: '/images/stone-villa-main-04.jpg',
      imageAlt: 'TEMENOS Stone Villa 메인 이미지 4',
    },
  ],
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
      imageSlides: [
        {
          imageSrc: '/images/stone-slide-1.jpg',
          imageAlt: 'TEMENOS Stone Villa Suite 이미지 1',
        },
      ],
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
      imageSlides: [
        {
          imageSrc: '/images/stone-slide-3.jpg',
          imageAlt: 'TEMENOS Stone Villa 2 Bedrooms 이미지',
        },
      ],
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
      imageSlides: [
        {
          imageSrc: '/images/stone-slide-2.jpg',
          imageAlt: 'TEMENOS Stone Villa 3 Bedrooms 이미지 1',
        },
        {
          imageSrc: '/images/stone-slide-4.jpg',
          imageAlt: 'TEMENOS Stone Villa 3 Bedrooms 이미지 2',
        },
      ],
    },
  ],
};

export function StoneVillaPage(props: SubMenuPageProps) {
  return <VillaDetailTemplate {...props} config={STONE_VILLA_CONFIG} />;
}
