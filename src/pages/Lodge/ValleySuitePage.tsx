import type { SubMenuPageProps } from '../About';
import {
  VillaDetailTemplate,
  type VillaDetailPageConfig,
} from './VillaDetailTemplate';

const VALLEY_SUITE_CONFIG: VillaDetailPageConfig = {
  title: '밸리 스위트 에스테이트',
  detailAriaLabel: '밸리 스위트 에스테이트 상세',
  sliderAriaLabel: 'Valley Suite 객실 이미지 슬라이드',
  introTitle: '밸리 스위트, 계곡의 바람과 빛이 머무는 파노라마 성소',
  introBlocks: [
    {
      id: 'valley-suite-private-terrace',
      imageSrc: '/images/lodge-valley-img01.jpg',
      imageAlt: '밸리 스위트 프라이빗 테라스와 계곡 풍경',
      mediaClass: 'forest-villa-intro__media--1163-444',
      lines: [
        '숲의 능선과 맑은 계곡이 한눈에 내려다보이는 밸리 스위트의 프라이빗 테라스는 자연의 가장 탁 트인 풍경을 온전히 소유하는 공간입니다.',
        '계곡을 따라 흐르는 은은한 물소리와 선선한 산바람을 마주하며 즐기는 야외 휴식과 따뜻한 온수 풀의 유영은, 시야를 가리는 것 없는 광활한 자연 속에서',
        '일상과 완벽히 분리된 깊은 해방감을 선사합니다.',
      ],
    },
    {
      id: 'valley-suite-interior',
      imageSrc: '/images/lodge-valley-img02.jpg',
      imageAlt: '파노라마 통창이 있는 밸리 스위트 실내',
      mediaClass: 'forest-villa-intro__media--1163-620',
      lines: [
        '계곡의 완만한 지형을 따라 설계된 밸리 스위트의 실내는 파노라마처럼 펼쳐지는 전면 통창을 통해 시간대마다 변하는 숲의 빛과 계절의 색채를',
        '공간 안으로 깊이 끌어들입니다. 여유로운 라운지와 침실이 유기적으로 연결된 구조 속에서 부드러운 자연 소재의 온기를 느끼며,',
        '머무는 매 순간 자연의 리듬과 호흡하는 온전한 쉼을 경험해 보세요.',
      ],
    },
  ],
  slides: [
    {
      id: 'valley-suite-main-02',
      imageSrc: '/images/valley-suite-main-02.jpg',
      imageAlt: 'TEMENOS Valley Suite 메인 이미지 2',
    },
    {
      id: 'valley-suite-main-01',
      imageSrc: '/images/valley-suite-main-01.jpg',
      imageAlt: 'TEMENOS Valley Suite 메인 이미지 1',
    },
    {
      id: 'valley-suite-main-03',
      imageSrc: '/images/valley-suite-main-03.jpg',
      imageAlt: 'TEMENOS Valley Suite 메인 이미지 3',
    },
    {
      id: 'valley-suite-main-04',
      imageSrc: '/images/valley-suite-main-04.jpg',
      imageAlt: 'TEMENOS Valley Suite 메인 이미지 4',
    },
  ],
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
      imageSlides: [
        {
          imageSrc: '/images/valley-slide-2.jpg',
          imageAlt: 'TEMENOS Valley Suite 기본형 이미지 1',
        },
        {
          imageSrc: '/images/valley-slide-1.jpg',
          imageAlt: 'TEMENOS Valley Suite 기본형 이미지 2',
        },
      ],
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
      imageSlides: [
        {
          imageSrc: '/images/valley-slide-3.jpg',
          imageAlt: 'TEMENOS Valley Suite Estate 이미지 1',
        },
        {
          imageSrc: '/images/valley-slide-4.jpg',
          imageAlt: 'TEMENOS Valley Suite Estate 이미지 2',
        },
      ],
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
      imageSlides: [
        {
          imageSrc: '/images/valley-slide-5.jpg',
          imageAlt: 'TEMENOS Valley Suite 3 Bedrooms 이미지',
        },
      ],
    },
  ],
};

export function ValleySuitePage(props: SubMenuPageProps) {
  return <VillaDetailTemplate {...props} config={VALLEY_SUITE_CONFIG} />;
}
