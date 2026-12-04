import { AboutKvSection } from '../About/AboutKvSection';
import type { SubMenuPageProps } from '../About';
import './HousePage.css';

interface HouseStoryBlock {
  id: string;
  reverse?: boolean;
  titleLines: readonly string[];
  paragraphs: readonly (readonly string[])[];
  imageSrc: string;
  imageAlt: string;
}

const HOUSE_BLOCKS: readonly HouseStoryBlock[] = [
  {
    id: 'house-overview',
    titleLines: ['house'],
    paragraphs: [
      [
        '숲속에 낮게 내려앉은 열 채의 독채 빌라와 고요한 휴식을 여는',
        '로비, 대지의 미식을 선보이는 다이닝과 바, 그리고 자연과 맞닿은',
        '수영장 및 다양한 웰니스 공간까지.',
      ],
      [
        '테메노스 하우스를 이루는 모든 공간은 일상의 소음을 비워내고',
        '온전한 나만의 속도를 되찾도록 설계되었습니다.',
      ],
    ],
    imageSrc: '/images/house01.jpg',
    imageAlt: '테메노스 하우스 전경',
  },
  {
    id: 'house-daylight',
    reverse: true,
    titleLines: ['DAYLIGHT', 'IN THE HOUSE'],
    paragraphs: [
      [
        '짙은 녹음 사이로 아침 햇살이 스며드는 시간, 테메노스 하우스는',
        '거대한 통창을 통해 숲의 빛과 바람을 안으로 들입니다.',
      ],
      [
        '고요한 SHALA로 하루를 여는 웰컴 로비부터 계절의 윤슬이',
        '일렁이는 사계절 온수 풀, 이슬 머금은 잣나무 산책로까지.',
        '자연과 건축의 경계가 허물어지는 낮의 공간에서',
        '온전한 해방을 마주해 보세요.',
      ],
    ],
    imageSrc: '/images/house02.jpg',
    imageAlt: '낮의 테메노스 하우스 공간',
  },
  {
    id: 'house-evening',
    titleLines: ['EVENING AT', 'TEMENOS'],
    paragraphs: [
      [
        '산속에 고요한 어둠이 내려앉으면 하우스는 낮과는 전혀 다른',
        '깊고 아늑한 표정을 드러냅니다. 은은한 간접 조명 아래 로컬 제철',
        '미식이 차려지는 다이닝과 내추럴 와인 한 잔으로 하루를',
        '마무리하는 프라이빗 바까지.',
      ],
      [
        '외부의 모든 빛과 소음이 잦아든 밤,',
        '오직 당신만을 위해 켜진 따뜻한 불빛 속에서',
        '깊은 사색의 시간을 누려보세요.',
      ],
    ],
    imageSrc: '/images/house03.jpg',
    imageAlt: '밤의 테메노스 하우스 다이닝과 바',
  },
];

function renderLines(lines: readonly string[]) {
  return lines.map((line, index) => (
    <span key={line}>
      {line}
      {index < lines.length - 1 && <br />}
    </span>
  ));
}

export function HousePage(_props: SubMenuPageProps) {
  return (
    <main className="house-page">
      <AboutKvSection
        title="HOUSE"
        imageSrc="/images/house-kv.jpg"
        imageAlt="TEMENOS HOUSE 키비주얼"
        scrollShrink={false}
      />

      <div className="house-sections">
        {HOUSE_BLOCKS.map((block) => (
          <section
            key={block.id}
            id={block.id}
            className={`house-intro__inner ${
              block.reverse ? 'house-intro__inner--reverse' : ''
            }`}
            aria-label={block.titleLines.join(' ')}
          >
            <div className="house-intro__text">
              <h2 className="house-intro__title">
                {renderLines(block.titleLines)}
              </h2>
              {block.paragraphs.map((lines, pIdx) => (
                <p
                  key={`${block.id}-p-${pIdx}`}
                  className={`house-intro__desc ${
                    pIdx > 0 ? 'house-intro__desc--second' : ''
                  }`}
                >
                  {renderLines(lines)}
                </p>
              ))}
            </div>

            <div className="house-intro__media">
              <img
                src={block.imageSrc}
                alt={block.imageAlt}
                className="house-intro__img"
              />
            </div>
          </section>
        ))}
      </div>

      <section className="house-location" aria-label="오시는 길">
        <div className="house-location__divider" aria-hidden="true" />
        <div className="house-location__map-wrap">
          <img
            src="/images/map.jpg"
            alt="TEMENOS HOUSE 오시는 길 지도"
            className="house-location__map-img"
          />
        </div>
      </section>
    </main>
  );
}
