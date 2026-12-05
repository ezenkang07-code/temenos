import { useRef, useState, type PointerEvent } from 'react';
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

const MIN_MAP_ZOOM = 1;
const MAX_MAP_ZOOM = 2.2;

export function HousePage(_props: SubMenuPageProps) {
  const [mapZoom, setMapZoom] = useState(1);
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const offsetStartRef = useRef({ x: 0, y: 0 });
  const mapStageRef = useRef<HTMLDivElement | null>(null);

  const clampMapOffset = (x: number, y: number, zoom: number) => {
    const stage = mapStageRef.current;
    if (!stage || zoom <= 1) return { x: 0, y: 0 };
    const maxX = ((stage.clientWidth * (zoom - 1)) / 2);
    const maxY = ((stage.clientHeight * (zoom - 1)) / 2);
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  };

  const handleZoomIn = () => {
    setMapZoom((prev) => Math.min(MAX_MAP_ZOOM, Number((prev + 0.25).toFixed(2))));
  };

  const handleZoomOut = () => {
    setMapZoom((prev) => {
      const next = Math.max(MIN_MAP_ZOOM, Number((prev - 0.25).toFixed(2)));
      setMapOffset((cur) => clampMapOffset(cur.x, cur.y, next));
      return next;
    });
  };

  const handleToggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (mapZoom <= 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    offsetStartRef.current = mapOffset;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = event.clientX - dragStartRef.current.x;
    const dy = event.clientY - dragStartRef.current.y;
    setMapOffset(
      clampMapOffset(
        offsetStartRef.current.x + dx,
        offsetStartRef.current.y + dy,
        mapZoom,
      ),
    );
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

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
        <div
          className={`house-location__map-wrap ${
            isExpanded ? 'house-location__map-wrap--expanded' : ''
          }`}
        >
          <div
            ref={mapStageRef}
            className={`house-location__map-stage ${
              mapZoom > 1 ? 'house-location__map-stage--pannable' : ''
            } ${isDragging ? 'house-location__map-stage--dragging' : ''}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <img
              src="/images/map.jpg"
              alt="TEMENOS HOUSE 오시는 길 지도"
              className="house-location__map-img"
              draggable={false}
              style={{
                transform: `translate3d(${mapOffset.x}px, ${mapOffset.y}px, 0) scale(${mapZoom})`,
              }}
            />
          </div>

          <div className="house-location__overlay">
            <div className="house-location__card">
              <h3 className="house-location__card-title">
                TEMENOS
                <br />
                HOUSE
              </h3>

              <div
                className="house-location__card-divider"
                aria-hidden="true"
              />

              <div className="house-location__info-group">
                <span className="house-location__info-label">주소</span>
                <p className="house-location__info-text">
                  경기도 양평군 서종면 문호숲길 45
                  <br />
                  45, Munhosup-gil, Seojong-myeon,
                  <br />
                  Yangpyeong-gun, Gyeonggi-do
                </p>
              </div>

              <div className="house-location__info-group house-location__info-group--phone">
                <span className="house-location__info-label">대표 번호</span>
                <a
                  href="tel:0212345678"
                  className="house-location__info-text house-location__info-link"
                >
                  02 - 1234 - 5678
                </a>
              </div>
            </div>

            <div className="house-location__controls">
              <div className="house-location__zoom-group">
                <button
                  type="button"
                  className="house-location__ctrl-btn"
                  aria-label="지도 확대"
                  disabled={mapZoom >= MAX_MAP_ZOOM}
                  onClick={handleZoomIn}
                >
                  +
                </button>
                <button
                  type="button"
                  className="house-location__ctrl-btn house-location__ctrl-btn--minus"
                  aria-label="지도 축소"
                  disabled={mapZoom <= MIN_MAP_ZOOM}
                  onClick={handleZoomOut}
                >
                  -
                </button>
              </div>

              <button
                type="button"
                className="house-location__ctrl-btn house-location__ctrl-btn--expand"
                aria-label={isExpanded ? '지도 원래 크기로 보기' : '지도 크게 보기'}
                aria-pressed={isExpanded}
                onClick={handleToggleExpand}
              >
                <img
                  src="/icons/map-icon.svg"
                  alt=""
                  aria-hidden="true"
                  width={12}
                  height={12}
                  className="house-location__ctrl-icon"
                />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
