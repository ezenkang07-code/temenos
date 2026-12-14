import { Fragment, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { AboutKvSection } from '../About/AboutKvSection';
import type { SubMenuPageProps } from '../About';
import './HousePage.css';

gsap.registerPlugin(ScrollTrigger);

interface HouseStoryBlock {
  id: string;
  reverse?: boolean;
  titleLines: readonly string[];
  paragraphs: readonly (readonly string[])[];
  mobileParagraphs?: readonly (readonly string[])[];
  imageSrc: string;
  imageAlt: string;
}

const HOUSE_BLOCKS: readonly HouseStoryBlock[] = [
  {
    id: 'house-overview',
    titleLines: ['house'],
    paragraphs: [
      [
        '숲속에 낮게 내려앉은 아홉 채의 독채 빌라와 고요한 휴식을 여는',
        '로비, 대지의 미식을 선보이는 다이닝과 바, 그리고 자연과 맞닿은',
        '수영장 및 다양한 웰니스 공간까지.',
      ],
      [
        '테메노스 하우스를 이루는 모든 공간은 일상의 소음을 비워내고',
        '온전한 나만의 속도를 되찾도록 설계되었습니다.',
      ],
    ],
    mobileParagraphs: [
      [
        '숲속에 낮게 내려앉은 아홉 채의 독채 빌라와 고요한 휴식을 여는 로비, 대지의 미식을 선보이는 다이닝과 바,',
        '그리고 자연과 맞닿은 수영장 및 다양한 웰니스 공간까지.',
      ],
      [
        '테메노스 하우스를 이루는 모든 공간은 일상의 소음을 비워내고 온전한 나만의 속도를 되찾도록 설계되었습니다.',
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
    mobileParagraphs: [
      [
        '짙은 녹음 사이로 아침 햇살이 스며드는 시간, 테메노스 하우스는 거대한 통창을 통해 숲의 빛과 바람을 안으로 들입니다.',
      ],
      [
        '고요한 SHALA로 하루를 여는 웰컴 로비부터 계절의 윤슬이 일렁이는 사계절 온수 풀, 이슬 머금은 잣나무 산책로까지.',
      ],
      [
        '자연과 건축의 경계가 허물어지는 낮의 공간에서 온전한 해방을 마주해 보세요.',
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
    mobileParagraphs: [
      [
        '산속에 고요한 어둠이 내려앉으면 하우스는 낮과는 전혀 다른 깊고 아늑한 표정을 드러냅니다.',
      ],
      [
        '은은한 간접 조명 아래 로컬 제철 미식이 차려지는 다이닝과 내추럴 와인 한 잔으로 하루를 마무리하는 프라이빗 바까지.',
      ],
      [
        '외부의 모든 빛과 소음이 잦아든 밤, 오직 당신만을 위해 켜진 따뜻한 불빛 속에서',
        '깊은 사색의 시간을 누려보세요.',
      ],
    ],
    imageSrc: '/images/house03.jpg',
    imageAlt: '밤의 테메노스 하우스 다이닝과 바',
  },
];

function renderTitleLines(lines: readonly string[]) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      <span className="house-intro__title-line">
        <span className="house-intro__title-line-inner">{line}</span>
      </span>
      {index < lines.length - 1 && <br />}
    </Fragment>
  ));
}

function renderParagraphLines(lines: readonly string[]) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      <span className="house-intro__desc-line">{line}</span>
      {index < lines.length - 1 && (
        <>
          {' '}
          <br />
        </>
      )}
    </Fragment>
  ));
}

const MIN_MAP_ZOOM = 12;
const MAX_MAP_ZOOM = 18;
const INITIAL_MAP_ZOOM = 16;
const INITIAL_MOBILE_MAP_ZOOM = 14;
const TEMENOS_PIN_COORDS: [number, number] = [37.6240, 127.3662];
const TEMENOS_INITIAL_CENTER: [number, number] = [37.6240, 127.3605];
const TEMENOS_MOBILE_CENTER: [number, number] = TEMENOS_PIN_COORDS;

export function HousePage(_props: SubMenuPageProps) {
  const [mapZoom, setMapZoom] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth <= 768
      ? INITIAL_MOBILE_MAP_ZOOM
      : INITIAL_MAP_ZOOM,
  );
  const [isExpanded, setIsExpanded] = useState(false);
  const pageRef = useRef<HTMLElement | null>(null);
  const locationRef = useRef<HTMLElement | null>(null);
  const mapStageRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const pageEl = pageRef.current;
    const locationEl = locationRef.current;
    if (!pageEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1025px)',
        canAnimate: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isDesktop, canAnimate } = context.conditions ?? {};
        if (!canAnimate) return;

        // 1. Alternating directional curtain wipe + title/line unmask + image parallax
        const storyBlocks = gsap.utils.toArray<HTMLElement>(
          '.house-intro__inner',
          pageEl,
        );

        storyBlocks.forEach((blockEl, idx) => {
          const isReverse = blockEl.classList.contains('house-intro__inner--reverse');
          const titleLines = blockEl.querySelectorAll('.house-intro__title-line-inner');
          const descEls = blockEl.querySelectorAll(
            isDesktop ? '.house-intro__desc--desktop' : '.house-intro__desc--mobile',
          );
          const mediaEl = blockEl.querySelector<HTMLElement>('.house-intro__media');
          const imgEl = blockEl.querySelector<HTMLElement>('.house-intro__img');
          const textCol = blockEl.querySelector<HTMLElement>('.house-intro__text');

          const revealTl = gsap.timeline({
            scrollTrigger: {
              trigger: blockEl,
              start: idx === 0 ? 'top 88%' : 'top 80%',
              once: true,
            },
          });

          if (titleLines.length > 0) {
            revealTl.from(titleLines, {
              yPercent: 112,
              rotateX: -24,
              letterSpacing: '0.08em',
              opacity: 0,
              duration: 1.0,
              stagger: 0.12,
              ease: 'expo.out',
              clearProps: 'transform,opacity,letterSpacing',
            });
          }

          if (descEls.length > 0) {
            revealTl.from(
              descEls,
              {
                y: 22,
                clipPath: 'inset(0% 0% 100% 0%)',
                opacity: 0,
                duration: 0.9,
                stagger: 0.14,
                ease: 'power3.out',
                clearProps: 'transform,opacity,clipPath',
              },
              0.16,
            );
          }

          if (mediaEl) {
            revealTl.from(
              mediaEl,
              {
                x: isReverse ? -28 : 28,
                clipPath: isReverse
                  ? 'inset(0% 100% 0% 0%)'
                  : 'inset(0% 0% 0% 100%)',
                duration: 1.2,
                ease: 'power3.out',
                clearProps: 'transform,clipPath',
              },
              0.1,
            );
          }

          if (imgEl && mediaEl) {
            gsap.fromTo(
              imgEl,
              { yPercent: -6, scale: 1.12 },
              {
                yPercent: 6,
                scale: 1.12,
                ease: 'none',
                scrollTrigger: {
                  trigger: mediaEl,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1.2,
                  invalidateOnRefresh: true,
                },
              },
            );
          }

          if (isDesktop && textCol) {
            gsap.fromTo(
              textCol,
              { y: idx === 0 ? 0 : 24 },
              {
                y: -24,
                ease: 'none',
                scrollTrigger: {
                  trigger: blockEl,
                  start: idx === 0 ? 'top 30%' : 'top bottom',
                  end: 'bottom top',
                  scrub: 1.3,
                  invalidateOnRefresh: true,
                },
              },
            );
          }
        });

        // 2. Location divider draw + map unmask + floating architectural card
        if (locationEl) {
          const dividerEl = locationEl.querySelector('.house-location__divider');
          const mapWrapEl = locationEl.querySelector('.house-location__map-wrap');
          const cardEl = locationEl.querySelector('.house-location__card');
          const cardDividerEl = locationEl.querySelector(
            '.house-location__card-divider',
          );
          const cardGroups = locationEl.querySelectorAll('.house-location__info-group');
          const ctrlBtns = locationEl.querySelectorAll('.house-location__ctrl-btn');

          const locTl = gsap.timeline({
            scrollTrigger: {
              trigger: locationEl,
              start: 'top 82%',
              once: true,
            },
          });

          if (dividerEl) {
            locTl.from(dividerEl, {
              scaleX: 0,
              duration: 1.05,
              ease: 'expo.out',
              clearProps: 'transform',
            });
          }

          if (mapWrapEl) {
            locTl.from(
              mapWrapEl,
              {
                clipPath: 'inset(8% 4% 0% 4%)',
                y: 28,
                duration: 1.15,
                ease: 'power3.out',
                clearProps: 'transform,clipPath',
              },
              0.12,
            );
          }

          if (cardEl) {
            locTl.from(
              cardEl,
              {
                y: 30,
                clipPath: 'inset(0% 0% 100% 0%)',
                duration: 0.95,
                ease: 'power3.out',
                clearProps: 'transform,clipPath',
              },
              0.32,
            );
          }

          if (cardDividerEl) {
            locTl.from(
              cardDividerEl,
              {
                scaleX: 0,
                duration: 0.75,
                ease: 'expo.out',
                clearProps: 'transform',
              },
              0.52,
            );
          }

          if (cardGroups.length > 0) {
            locTl.from(
              cardGroups,
              {
                x: -14,
                opacity: 0,
                duration: 0.7,
                stagger: 0.12,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              },
              0.56,
            );
          }

          if (ctrlBtns.length > 0) {
            locTl.from(
              ctrlBtns,
              {
                y: 14,
                scale: 0.85,
                opacity: 0,
                duration: 0.55,
                stagger: 0.08,
                ease: 'back.out(1.4)',
                clearProps: 'transform,opacity',
              },
              0.68,
            );
          }
        }
      },
      pageEl,
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const mapContainer = mapStageRef.current;
    if (!mapContainer) return;

    const isMobileMap = window.innerWidth <= 768;
    const initialCenter: [number, number] = isMobileMap
      ? TEMENOS_MOBILE_CENTER
      : TEMENOS_INITIAL_CENTER;
    const initialZoom = isMobileMap
      ? INITIAL_MOBILE_MAP_ZOOM
      : INITIAL_MAP_ZOOM;

    const map = L.map(mapContainer, {
      center: initialCenter,
      zoom: initialZoom,
      minZoom: MIN_MAP_ZOOM,
      maxZoom: MAX_MAP_ZOOM,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: MAX_MAP_ZOOM,
    }).addTo(map);

    const pinIcon = L.divIcon({
      className: 'house-location__pin-wrapper',
      html: `
        <div class="house-location__pin">
          <span class="house-location__pin-label">TEMENOS HOUSE</span>
          <svg class="house-location__pin-svg" width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M14 0C6.268 0 0 6.268 0 14C0 24.5 14 36 14 36C14 36 28 24.5 28 14C28 6.268 21.732 0 14 0Z" fill="#20201D"/>
            <circle cx="14" cy="13.5" r="4.5" fill="#F4F4F4"/>
          </svg>
          <span class="house-location__pin-shadow" aria-hidden="true"></span>
        </div>
      `,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    L.marker(TEMENOS_PIN_COORDS, { icon: pinIcon, interactive: false }).addTo(
      map,
    );

    map.on('zoomend', () => {
      setMapZoom(map.getZoom());
    });

    leafletMapRef.current = map;

    return () => {
      map.remove();
      leafletMapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    const rafId = window.requestAnimationFrame(() => {
      map.invalidateSize();
    });
    const timerId = window.setTimeout(() => {
      map.invalidateSize();
    }, 260);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [isExpanded]);

  const zoomAroundPin = (delta: number) => {
    const map = leafletMapRef.current;
    if (!map) return;

    const nextZoom = Math.max(
      MIN_MAP_ZOOM,
      Math.min(MAX_MAP_ZOOM, map.getZoom() + delta),
    );
    if (nextZoom === map.getZoom()) return;

    if (map.getBounds().contains(TEMENOS_PIN_COORDS)) {
      map.setZoomAround(TEMENOS_PIN_COORDS, nextZoom, { animate: true });
    } else {
      map.setView(TEMENOS_PIN_COORDS, nextZoom, { animate: true });
    }
  };

  const handleZoomIn = () => {
    zoomAroundPin(1);
  };

  const handleZoomOut = () => {
    zoomAroundPin(-1);
  };

  const handleToggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <main ref={pageRef} className="house-page">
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
                {renderTitleLines(block.titleLines)}
              </h2>
              {block.paragraphs.map((lines, pIdx) => (
                <p
                  key={`${block.id}-p-${pIdx}`}
                  className={`house-intro__desc house-intro__desc--desktop ${
                    pIdx > 0 ? 'house-intro__desc--second' : ''
                  }`}
                >
                  {renderParagraphLines(lines)}
                </p>
              ))}
              {block.mobileParagraphs?.map((lines, pIdx) => (
                <p
                  key={`${block.id}-mobile-p-${pIdx}`}
                  className={`house-intro__desc house-intro__desc--mobile ${
                    pIdx === 0 ? 'house-intro__desc--mobile-first' : ''
                  }`}
                >
                  {renderParagraphLines(lines)}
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

      <section ref={locationRef} className="house-location" aria-label="오시는 길">
        <div className="house-location__divider" aria-hidden="true" />
        <div
          className={`house-location__map-wrap ${
            isExpanded ? 'house-location__map-wrap--expanded' : ''
          }`}
        >
          <div
            ref={mapStageRef}
            className="house-location__map-stage"
            aria-label="TEMENOS HOUSE 오시는 길 실제 지도"
          />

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
